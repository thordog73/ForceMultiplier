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
        VStack(spacing: 0) {
            HStack(spacing: 12) {
                Button(action: browser.goBack) {
                    Label("Back", systemImage: "chevron.left")
                        .labelStyle(.iconOnly)
                        .font(.system(size: 21, weight: .bold))
                        .frame(width: 40, height: 40)
                }
                .accessibilityLabel("Back to previous page")
                .disabled(!browser.canGoBack)
                .opacity(browser.canGoBack ? 1.0 : 0.3)

                Button(action: browser.goHome) {
                    Label("Home", systemImage: "house.fill")
                        .labelStyle(.iconOnly)
                        .font(.system(size: 19))
                        .frame(width: 40, height: 40)
                }
                .accessibilityLabel("Block Academy home")

                VStack(alignment: .leading, spacing: 1) {
                    Text("Force Multiplier")
                        .font(.system(size: 12, weight: .semibold))
                        .foregroundStyle(Color(red: 0.61, green: 0.87, blue: 1))
                    Text("Block Academy")
                        .font(.system(size: 17, weight: .bold))
                        .lineLimit(1)
                        .minimumScaleFactor(0.8)
                }

                Spacer(minLength: 0)

                Button(action: browser.reload) {
                    Image(systemName: "arrow.clockwise")
                        .font(.system(size: 17, weight: .semibold))
                        .frame(width: 38, height: 40)
                }
                .accessibilityLabel("Reload current game")
            }
            .foregroundStyle(.white)
            .padding(.horizontal, 8)
            .padding(.vertical, 5)
            .background(Color(red: 0.055, green: 0.11, blue: 0.28))

            if let webView = browser.webView {
                AcademyWebView(webView: webView)
                    .id(browser.pageID)
                    .background(Color(red: 0.05, green: 0.09, blue: 0.24))
            } else {
                ProgressView("Opening Block Academy…")
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
            }
        }
        .background(Color(red: 0.055, green: 0.11, blue: 0.28))
        .alert("Unable to open game", isPresented: $browser.showError) {
            Button("Home") { browser.goHome() }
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
