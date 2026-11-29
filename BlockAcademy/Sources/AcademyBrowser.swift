import Foundation
import Combine
import WebKit
import UIKit
import AVFoundation

// Rebuild one WebView per page rather than repeatedly calling loadFileURL on the same
// view. This is compatible with WebKit's file access sandbox, including recent iOS releases.
@MainActor
final class AcademyBrowser: NSObject, ObservableObject, WKNavigationDelegate {
    @Published private(set) var webView: WKWebView?
    @Published private(set) var canGoBack: Bool = false
    @Published private(set) var pageID: UUID = UUID()
    @Published var showError: Bool = false
    @Published var errorMessage: String = ""

    private let pages: Set<String> = [
        "index.html",
        "BlockAcademy_50_Skills.html",
        "BlockAcademy_Advanced_Case_Studio.html",
        "Force_Multiplier_Block_Academy_Control_Charts.html",
        "Force_Multiplier_Block_Academy_Statistics_Course.html",
        "Force_Multiplier_Block_Academy_Course_Overview.html",
        "Force_Multiplier_Block_Academy_Routes_and_Fleet.html",
        "Privacy.html"
    ]
    private var history: [String] = []
    private var currentPage = "BlockAcademy_50_Skills.html"
    private let storagePrefix = "FMBA.progress."
    private let nativeVoice = AcademyVoiceHandler()

    override init() {
        super.init()
        open("BlockAcademy_50_Skills.html", recordingHistory: false)
    }

    func goHome() {
        history.removeAll()
        open("BlockAcademy_50_Skills.html", recordingHistory: false)
    }

    func goBack() {
        guard let previous = history.popLast() else { return }
        open(previous, recordingHistory: false)
    }

    func reload() {
        open(currentPage, recordingHistory: false)
    }

    private func open(_ filename: String, recordingHistory: Bool) {
        nativeVoice.stop()
        guard pages.contains(filename),
              let folder = Bundle.main.resourceURL?.appendingPathComponent("Web", isDirectory: true),
              FileManager.default.fileExists(atPath: folder.appendingPathComponent(filename).path)
        else {
            errorMessage = "The bundled game page is missing: \(filename)"
            showError = true
            return
        }
        if recordingHistory { history.append(currentPage) }
        currentPage = filename
        canGoBack = !history.isEmpty

        let configuration = WKWebViewConfiguration()
        configuration.websiteDataStore = WKWebsiteDataStore.default()
        configuration.defaultWebpagePreferences.allowsContentJavaScript = true
        let scripts = configuration.userContentController
        let nativeStore = NativeStorageHandler(browser: self)
        scripts.add(nativeStore, name: "academyStorage")
        scripts.add(nativeVoice, name: "academyVoice")
        scripts.addUserScript(WKUserScript(source: makeStorageScript(), injectionTime: .atDocumentStart, forMainFrameOnly: true))
        scripts.addUserScript(WKUserScript(source: """
            document.addEventListener('click', function(event) {
              if (event.target.closest('button,.block,.tile,[role="button"]')) {
                window.webkit.messageHandlers.academyStorage.postMessage({ action:'tap' });
              }
            }, {passive:true});
            """, injectionTime: .atDocumentEnd, forMainFrameOnly: true))

        let view = WKWebView(frame: .zero, configuration: configuration)
        view.navigationDelegate = self
        view.backgroundColor = UIColor(red: 0.05, green: 0.09, blue: 0.24, alpha: 1)
        view.isOpaque = false
        view.scrollView.contentInsetAdjustmentBehavior = .never
        view.scrollView.bounces = true
        // JavaScript and images live entirely inside the read-access directory.
        view.loadFileURL(folder.appendingPathComponent(filename), allowingReadAccessTo: folder)
        webView = view
        pageID = UUID()
    }

    // Native progress persistence avoids ambiguous localStorage behavior for file:// origins.
    private func makeStorageScript() -> String {
        let prefix = storagePrefix
        var values: [String: String] = [:]
        for (key, value) in UserDefaults.standard.dictionaryRepresentation() where key.hasPrefix(prefix) {
            if let string = value as? String {
                values[String(key.dropFirst(prefix.count))] = string
            }
        }
        let jsonData = (try? JSONSerialization.data(withJSONObject: values, options: [.sortedKeys, .fragmentsAllowed])) ?? Data("{}".utf8)
        let json = String(data: jsonData, encoding: .utf8) ?? "{}"
        return """
            (function() {
              const values = \(json);
              window.BlockAcademyStore = {
                getItem: function(k) {
                  k = String(k);
                  return Object.prototype.hasOwnProperty.call(values, k) ? values[k] : null;
                },
                setItem: function(k,v) {
                  k = String(k); v = String(v); values[k] = v;
                  window.webkit.messageHandlers.academyStorage.postMessage({action:'set',key:k,value:v});
                },
                removeItem: function(k) {
                  k = String(k); delete values[k];
                  window.webkit.messageHandlers.academyStorage.postMessage({action:'remove',key:k});
                }
              };
            })();
            """
    }

    fileprivate func handleMessage(_ body: Any) {
        guard let message = body as? [String: Any], let action = message["action"] as? String else { return }
        if action == "tap" {
            UIImpactFeedbackGenerator(style: .light).impactOccurred()
            return
        }
        guard let key = message["key"] as? String, key.count <= 128 else { return }
        let storedKey = storagePrefix + key
        if action == "set", let value = message["value"] as? String, value.utf8.count <= 2_000_000 {
            UserDefaults.standard.set(value, forKey: storedKey)
        } else if action == "remove" {
            UserDefaults.standard.removeObject(forKey: storedKey)
        }
    }

    func webView(_ webView: WKWebView,
                 decidePolicyFor navigationAction: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let url = navigationAction.request.url else { decisionHandler(.cancel); return }
        if url.isFileURL {
            let filename = url.lastPathComponent
            guard pages.contains(filename) else { decisionHandler(.cancel); return }
            if filename == currentPage { decisionHandler(.allow); return }
            decisionHandler(.cancel)
            DispatchQueue.main.async { [weak self] in self?.open(filename, recordingHistory: true) }
            return
        }
        if url.scheme == "about" { decisionHandler(.allow); return }
        if ["https", "http", "mailto"].contains(url.scheme ?? ""), navigationAction.navigationType == .linkActivated {
            decisionHandler(.cancel)
            UIApplication.shared.open(url)
            return
        }
        decisionHandler(.cancel)
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        let installed = AVSpeechSynthesisVoice.speechVoices()
            .filter { $0.language.lowercased().hasPrefix("en") }
            .map { voice in
                ["id": voice.identifier, "name": voice.name, "lang": voice.language,
                 "gender": voice.gender == .male ? "male" : voice.gender == .female ? "female" : "unspecified"]
            }
        if let bytes = try? JSONSerialization.data(withJSONObject: installed),
           let json = String(data: bytes, encoding: .utf8) {
            webView.evaluateJavaScript("window.BAVoice?.setNativeVoices(\(json))", completionHandler: nil)
        }
    }

    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        errorMessage = error.localizedDescription
        showError = true
    }
}

private final class NativeStorageHandler: NSObject, WKScriptMessageHandler {
    weak var browser: AcademyBrowser?
    init(browser: AcademyBrowser) { self.browser = browser }
    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        Task { @MainActor [weak browser] in browser?.handleMessage(message.body) }
    }
}


// Offline speech in the signed iOS app. All text stays on the device.
@MainActor
private final class AcademyVoiceHandler: NSObject, WKScriptMessageHandler {
    private let synthesizer = AVSpeechSynthesizer()

    func stop() {
        synthesizer.stopSpeaking(at: .immediate)
    }

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let info = message.body as? [String: Any],
              let action = info["action"] as? String else { return }
        if action == "stop" { stop(); return }
        guard action == "speak", let raw = info["text"] as? String, !raw.isEmpty else { return }
        let text = String(raw.prefix(600))
        let speed = Float((info["rate"] as? NSNumber)?.doubleValue ?? 1.0)
        let pitch = Float((info["pitch"] as? NSNumber)?.doubleValue ?? 1.0)
        let volume = Float((info["volume"] as? NSNumber)?.doubleValue ?? 1.0)
        let utterance = AVSpeechUtterance(string: text)
        utterance.rate = min(AVSpeechUtteranceMaximumSpeechRate,
                             max(AVSpeechUtteranceMinimumSpeechRate,
                                 AVSpeechUtteranceDefaultSpeechRate * min(1.7, max(0.65, speed))))
        utterance.pitchMultiplier = min(1.9, max(0.6, pitch))
        utterance.volume = min(1.0, max(0.0, volume))
        if let identity = info["voice"] as? String, identity != "auto" {
            utterance.voice = AVSpeechSynthesisVoice(identifier: identity)
                ?? AVSpeechSynthesisVoice.speechVoices().first(where: { $0.name == identity })
        }
        // On a native iPhone/iPad, Apple's voice metadata identifies male and
        // female voices. This is an actual voice selection, not just pitch shifting.
        if utterance.voice == nil, let preferred = info["gender"] as? String,
            preferred == "male" || preferred == "female" {
            let matching = AVSpeechSynthesisVoice.speechVoices().filter { voice in
                voice.language.lowercased().hasPrefix("en") &&
                (preferred == "male" ? voice.gender == .male : voice.gender == .female)
            }
            utterance.voice = matching.sorted { first, second in
                let firstUS = first.language.lowercased() == "en-us"
                let secondUS = second.language.lowercased() == "en-us"
                if firstUS != secondUS { return firstUS }
                return first.quality.rawValue > second.quality.rawValue
            }.first
        }
        if utterance.voice == nil { utterance.voice = AVSpeechSynthesisVoice(language: "en-US") }
        stop()
        synthesizer.speak(utterance)
    }
}
