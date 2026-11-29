package in.billgst.app;

import com.getcapacitor.BridgeActivity;

import android.graphics.Color;
import android.os.Bundle;
import android.webkit.CookieManager;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.view.View;
import androidx.core.graphics.Insets;
import androidx.core.splashscreen.SplashScreen;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        // Fast Splash Screen: Release splash immediately so app opens under 300ms
        try {
            SplashScreen splashScreen = SplashScreen.installSplashScreen(this);
            splashScreen.setKeepOnScreenCondition(() -> false);
        } catch (Exception e) {}

        registerPlugin(NativeContactPicker.class);
        super.onCreate(savedInstanceState);

        // Ensure Android 15/16 status bar has dark background + white visible icons and never overlaps content
        try {
            WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
            getWindow().setStatusBarColor(Color.parseColor("#0f172a"));
            getWindow().setNavigationBarColor(Color.parseColor("#ffffff"));
            WindowInsetsControllerCompat controller = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
            if (controller != null) {
                controller.setAppearanceLightStatusBars(false);
                controller.setAppearanceLightNavigationBars(true);
            }
            View contentView = findViewById(android.R.id.content);
            if (contentView != null) {
                contentView.setBackgroundColor(Color.parseColor("#0f172a"));
                ViewCompat.setOnApplyWindowInsetsListener(contentView, (v, windowInsets) -> {
                    Insets insets = windowInsets.getInsets(WindowInsetsCompat.Type.systemBars());
                    v.setPadding(insets.left, insets.top, insets.right, insets.bottom);
                    return WindowInsetsCompat.CONSUMED;
                });
            }
        } catch (Exception e) {}

        // Boost WebView Performance & Enable Instant Local Disk Caching + Persistent Cookies
        try {
            WebView webView = getBridge().getWebView();
            if (webView != null) {
                webView.setBackgroundColor(Color.parseColor("#0f172a"));
                WebSettings settings = webView.getSettings();
                settings.setDomStorageEnabled(true);
                settings.setDatabaseEnabled(true);
                settings.setCacheMode(WebSettings.LOAD_DEFAULT);
                settings.setRenderPriority(WebSettings.RenderPriority.HIGH);
                settings.setEnableSmoothTransition(true);
                settings.setOffscreenPreRaster(true);
                settings.setLoadsImagesAutomatically(true);
                settings.setBlockNetworkImage(false);
                webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);
                webView.setScrollBarStyle(View.SCROLLBARS_INSIDE_OVERLAY);

                // Enable and persist login cookies permanently across app restarts
                CookieManager cookieManager = CookieManager.getInstance();
                cookieManager.setAcceptCookie(true);
                cookieManager.setAcceptThirdPartyCookies(webView, true);
                cookieManager.flush();

                // If user is already authenticated, jump straight to dashboard bypassing landing page
                String cookies = cookieManager.getCookie("https://billgst.in");
                boolean isAuthenticated = cookies != null && (
                    cookies.contains("next-auth.session-token") ||
                    cookies.contains("__Secure-next-auth.session-token")
                );

                if (isAuthenticated && savedInstanceState == null) {
                    webView.post(() -> {
                        webView.loadUrl("https://billgst.in/dashboard");
                    });
                }
            }
        } catch (Exception e) {
            // Non-fatal if bridge not ready yet
        }
    }

    @Override
    public void onResume() {
        super.onResume();
        try {
            CookieManager.getInstance().flush();
        } catch (Exception e) {}
    }

    @Override
    public void onPause() {
        super.onPause();
        try {
            CookieManager.getInstance().flush();
        } catch (Exception e) {}
    }

    @Override
    public void onDestroy() {
        super.onDestroy();
        try {
            CookieManager.getInstance().flush();
        } catch (Exception e) {}
    }
}
