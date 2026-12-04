package ir.dehgmahdi.planner

import android.webkit.JavascriptInterface

/**
 * مرز ارتباط رابط وب با قابلیت‌های بومی اندروید.
 * این کلاس فقط پیام‌ها را به میزبان اندرویدی تحویل می‌دهد؛
 * منطق ذخیره‌سازی، اعلان و پشتیبان‌گیری در لایه میزبان باقی می‌ماند.
 */
internal class PlannerBridge(private val host: Host) {
    interface Host {
        fun sync(json: String)
        fun perm()
        fun test()
        fun backupNow()
        fun restorePick()
        fun pickDir()
        fun autoBackup(on: Boolean)
        fun exportFile(name: String, mime: String, content: String)
        fun bars(dark: Boolean)
    }

    @JavascriptInterface fun sync(json: String) = host.sync(json)
    @JavascriptInterface fun perm() = host.perm()
    @JavascriptInterface fun test() = host.test()
    @JavascriptInterface fun backupNow() = host.backupNow()
    @JavascriptInterface fun restorePick() = host.restorePick()
    @JavascriptInterface fun pickDir() = host.pickDir()
    @JavascriptInterface fun autoBackup(on: Boolean) = host.autoBackup(on)
    @JavascriptInterface fun exportFile(name: String, mime: String, content: String) =
        host.exportFile(name, mime, content)
    @JavascriptInterface fun bars(dark: Boolean) = host.bars(dark)
}
