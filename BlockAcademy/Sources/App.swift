import SwiftUI

@main
struct ForceMultiplierBlockAcademyApp: App {
    var body: some Scene {
        WindowGroup {
            AcademyRootView()
                .preferredColorScheme(.dark)
        }
    }
}

struct AcademyRootView: View {
    @StateObject private var browser = AcademyBrowser()

    var body: some View {
        Group {
            if let webView = browser.webView {
                AcademyWebView(webView: webView)
                    .id(browser.pageID)
                    .background(Color(red: 0.055, green: 0.11, blue: 0.28))
                    // The game itself supplies its minimal navigation and floating HUD.
                    // Removing the old native toolbar frees the screen for charts/maps.
                    .ignoresSafeArea(.container, edges: .bottom)
            } else {
                ProgressView("Opening Block Academy…")
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
            }
        }
        .background(Color(red: 0.055, green: 0.11, blue: 0.28))
        .alert("Unable to open game", isPresented: $browser.showError) {
            Button("50 Skills Course") { browser.goHome() }
        } message: {
            Text(browser.errorMessage)
        }
    }
}

import WebKit

struct AcademyWebView: UIViewRepresentable {
    let webView: WKWebView

    func makeUIView(context: Context) -> WKWebView { webView }
    func updateUIView(_ uiView: WKWebView, context: Context) {}
}
