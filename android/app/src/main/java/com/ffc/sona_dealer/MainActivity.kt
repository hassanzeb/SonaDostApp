package com.ffc.sona_dealer

import android.os.Bundle
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.zoontek.rnbootsplash.RNBootSplash

class MainActivity : ReactActivity() {

  companion object {
    var splashShown = false
  }

override fun onCreate(savedInstanceState: Bundle?) {
    RNBootSplash.init(this, R.style.BootSplashTheme) // Show splash screen
    setTheme(R.style.AppTheme) // 👈 Reset the theme to your normal app theme
    super.onCreate(null)
}


  override fun getMainComponentName(): String = "SonaDost"

  override fun createReactActivityDelegate(): ReactActivityDelegate =
    DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled)
}
