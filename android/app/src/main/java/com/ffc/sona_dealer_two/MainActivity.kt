package com.ffc.sona_dealer_two

import android.os.Bundle
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.zoontek.rnbootsplash.RNBootSplash
import android.view.WindowManager;


class MainActivity : ReactActivity() {

  companion object {
    var splashShown = false
  }

override fun onCreate(savedInstanceState: Bundle?) {
    RNBootSplash.init(this, R.style.BootSplashTheme) // Show splash screen
    setTheme(R.style.AppTheme) // 👈 Reset the theme to your normal app theme
    super.onCreate(null)
    //getWindow().setFlags(WindowManager.LayoutParams.FLAG_SECURE, WindowManager.LayoutParams.FLAG_SECURE)

}


  override fun getMainComponentName(): String = "SonaDost"

  override fun createReactActivityDelegate(): ReactActivityDelegate =
    DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled)
}
