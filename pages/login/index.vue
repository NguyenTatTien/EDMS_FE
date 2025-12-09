<template>
  <!-- Nền xám nhạt -->
  <div class="h-full bg-slate-100 bg-gradient-to-br from-blue-50 to-blue-100">
    <div class="mx-auto max-w-6xl px-4 md:px-6 py-12 h-full">
      <div class="grid md:grid-cols-2 items-center gap-10 h-full">
        <!-- Trái: minh họa nhà máy (ẩn trên mobile) -->
        <div class="hidden md:block select-none">
          <div id="login-top" style="width: 100%; padding-top: -10px;text-align: center;">
   
    <img src="../../assets/Images/XTPPL-removebg.png" style="height: 250px;  width: 100%; border:unset !important; padding-top: 0px !important;"/>
                <br />
  <h1 style="color: #33b5e5; width: 100% !important; padding-top: -10px  ">XTPP- Xekong Thermal Power Plant Project</h1>
</div>
        </div>
        <!-- Phải: card form trắng bo tròn, đổ bóng -->
        <div class="h-full px-2 w-[500px] flex items-center">
        <div class="bg-white rounded-3xl shadow-sm p-8 md:p-10 lg:p-12 h-full max-h-[650px] w-full">
          <div>
            <h2 class="text-3xl font-bold text-gray-800">Welcome back 👋</h2>
            <p class="text-gray-500 mt-2">Sign in to your account</p>
          </div>
          <form class="mt-8 space-y-6" @submit.prevent="onSubmit">
            <!-- Email -->
            <div>
              <label for="email" class="block text-slate-700 mb-2">User Name</label>
              <InputText
                id="email"
                v-model="email"
                type="text"
                placeholder="Enter your user name"
                class="w-full"
                :pt="{
                  root: { class: 'w-full h-12 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-200 focus:border-blue-500' }
                }"
              />
            </div>
            <!-- Password -->
            <div>
              <label for="password" class="block text-slate-700 mb-2">Password</label>
              <Password
                id="password"
                v-model="password"
                toggleMask
                :feedback="false"
                placeholder="••••••••"
                class="w-full"
                inputClass="w-full"
                :pt="{
                  root: { class: 'w-full h-12 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-200 focus:border-blue-500' },
                }"
              />
            </div>
            <div class="text-red-500 text-sm">
                {{ errorMessage }}
              </div>

            <div class="flex justify-between items-center text-sm">
        <label class="inline-flex items-center space-x-2">
          <Checkbox v-model="rememberMe" :binary="true" />
          <!-- <input type="checkbox" class="accent-blue-600"> -->
          <span>Remember me</span>
        </label>
        <a href="#" class="text-blue-600 hover:text-blue-800 font-medium">Forgot password?</a>
      </div>
            <!-- Nút Log in xanh dương, bo lớn -->
            <Button
              type="submit"
              :loading="loading"
              label="Log in"
              icon="pi pi-sign-in"
              :pt="{
                root: { class: 'w-full h-12 rounded-xl bg-blue-800 hover:bg-blue-800 border-none shadow-md focus:shadow-lg' },
                label: { class: 'text-base font-medium' },
                icon: { class: 'mr-2' }
              }"
            />
                      <p class="text-center text-gray-500 text-sm">
                Don’t have an account?
                <a href="#" class="text-blue-600 font-semibold hover:underline">Contact Admin</a>
              </p>
            <!-- Forgot password -->
            <div class="text-center">
              <NuxtLink to="/" class="text-slate-500 hover:text-slate-700 hover:underline">
              </NuxtLink>
            </div>
          </form>
        </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
definePageMeta({ layout: 'blank' })
import { ref,onMounted } from 'vue'
onMounted(() => {
  if(localStorage.getItem('rememberMe')) {
    rememberMe.value = true
    email.value = localStorage.getItem('email')
    password.value = localStorage.getItem('password')
  }
})
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Button from 'primevue/button'
import Checkbox from 'primevue/checkbox'
import { useUser } from '~/stores/user'
import { UsersLoginHistory } from '~/models/userLoginHistory'
import { useMenu } from '~/stores/menu'
const email = ref('')
const password = ref('')
const loading = ref(false)
const rememberMe = ref(false)
const errorMessage = ref('')
const onSubmit = async () => {
  loading.value = true
  try { 
    useMenu().clearMenu();
    const userStore = useUser();
    
    var os = await InforClient();
    var userLoginHistory = {...UsersLoginHistory};
    userLoginHistory.OSDetail = os.os;
    userLoginHistory.Browser = os.browser;
    userLoginHistory.HostNameComputer = os.hostName;
    userLoginHistory.IpAddress = os.ipAddress;
    userLoginHistory.LocalTime = os.localTime;
    userLoginHistory.LocalDate = os.localDate;
   
    await userStore.login(UsersLoginHistory, email.value, password.value)
    if(rememberMe.value) {
      localStorage.setItem('rememberMe', 'true')
      localStorage.setItem('email', email.value)
      localStorage.setItem('password', password.value)
    } else {
      localStorage.removeItem('rememberMe')
      localStorage.removeItem('email')
      localStorage.removeItem('password')
    }
    navigateTo('/')
  } catch (error) {

    errorMessage.value = error.response.data.message
  } finally {
    loading.value = false
  }
}
const InforClient = async() => {  
  var year = new Date().getFullYear();
  var month = new Date().getMonth() + 1;
  var day = new Date().getDate();
  var hh = new Date().getHours();
  var m = new Date().getMinutes();
  var s = new Date().getSeconds();
  var ss = new Date().getMilliseconds();
  var localTime = hh + ":" + m + ":" + s + ":" + ss;
  var localDate = day + "/" + month + "/" + year;
  var unknown = '-';
  var nVer = navigator.appVersion;
  var nAgt = navigator.userAgent;
  var browserName = navigator.appName;
  var fullVersion = '' + parseFloat(navigator.appVersion);
  var majorVersion = parseInt(navigator.appVersion, 10);
  var nameOffset, verOffset, ix;
  // In Opera, the true version is after "Opera" or after "Version"
  if ((verOffset = nAgt.indexOf("Opera")) != -1) {
      browserName = "Opera";
      fullVersion = nAgt.substring(verOffset + 6);
      if ((verOffset = nAgt.indexOf("Version")) != -1)
          fullVersion = nAgt.substring(verOffset + 8);
  }
  // In MSIE, the true version is after "MSIE" in userAgent
  else if ((verOffset = nAgt.indexOf("MSIE")) != -1) {
      browserName = "Microsoft Internet Explorer";
      fullVersion = nAgt.substring(verOffset + 5);
  }
  else if ((verOffset = nAgt.indexOf("coc_coc_browser")) != -1) {
      browserName = "coc_coc";
      fullVersion = nAgt.substring(verOffset + 16);
  }
  
  // In Chrome, the true version is after "Chrome" 
  else if ((verOffset = nAgt.indexOf("Chrome")) != -1) {
      browserName = "Chrome";
      fullVersion = nAgt.substring(verOffset + 7);
  }
  // In Safari, the true version is after "Safari" or after "Version" 
  else if ((verOffset = nAgt.indexOf("Safari")) != -1) {
      browserName = "Safari";
      fullVersion = nAgt.substring(verOffset + 7);
      if ((verOffset = nAgt.indexOf("Version")) != -1)
          fullVersion = nAgt.substring(verOffset + 8);
  }
  // In Firefox, the true version is after "Firefox" 
  else if ((verOffset = nAgt.indexOf("Firefox")) != -1) {
      browserName = "Firefox";
      fullVersion = nAgt.substring(verOffset + 8);
  }
  // In most other browsers, "name/version" is at the end of userAgent 
  else if ((nameOffset = nAgt.lastIndexOf(' ') + 1) < (verOffset = nAgt.lastIndexOf('/'))) {
      browserName = nAgt.substring(nameOffset, verOffset);
      fullVersion = nAgt.substring(verOffset + 1);
      if (browserName.toLowerCase() == browserName.toUpperCase()) {
          browserName = navigator.appName;
      }
  }
  // trim the fullVersion string at semicolon/space if present
  if ((ix = fullVersion.indexOf(";")) != -1)
      fullVersion = fullVersion.substring(0, ix);
  if ((ix = fullVersion.indexOf(" ")) != -1)
      fullVersion = fullVersion.substring(0, ix);
  majorVersion = parseInt('' + fullVersion, 10);
  if (isNaN(majorVersion)) {
      fullVersion = '' + parseFloat(navigator.appVersion);
      majorVersion = parseInt(navigator.appVersion, 10);
  }
  var getbrowser = browserName + " (" + fullVersion + ")";
  var os = unknown;
  var clientStrings = [
      { s: 'Windows 10', r: /(Windows 10.0|Windows NT 10.0)/ },
      { s: 'Windows 8.1', r: /(Windows 8.1|Windows NT 6.3)/ },
      { s: 'Windows 8', r: /(Windows 8|Windows NT 6.2)/ },
      { s: 'Windows 7', r: /(Windows 7|Windows NT 6.1)/ },
      { s: 'Windows Vista', r: /Windows NT 6.0/ },
      { s: 'Windows Server 2003', r: /Windows NT 5.2/ },
      { s: 'Windows XP', r: /(Windows NT 5.1|Windows XP)/ },
      { s: 'Windows 2000', r: /(Windows NT 5.0|Windows 2000)/ },
      { s: 'Windows ME', r: /(Win 9x 4.90|Windows ME)/ },
      { s: 'Windows 98', r: /(Windows 98|Win98)/ },
      { s: 'Windows 95', r: /(Windows 95|Win95|Windows_95)/ },
      { s: 'Windows NT 4.0', r: /(Windows NT 4.0|WinNT4.0|WinNT|Windows NT)/ },
      { s: 'Windows CE', r: /Windows CE/ },
      { s: 'Windows 3.11', r: /Win16/ },
      { s: 'Android', r: /Android/ },
      { s: 'Open BSD', r: /OpenBSD/ },
      { s: 'Sun OS', r: /SunOS/ },
      { s: 'Linux', r: /(Linux|X11)/ },
      { s: 'iOS', r: /(iPhone|iPad|iPod)/ },
      { s: 'Mac OS X', r: /Mac OS X/ },
      { s: 'Mac OS', r: /(MacPPC|MacIntel|Mac_PowerPC|Macintosh)/ },
      { s: 'QNX', r: /QNX/ },
      { s: 'UNIX', r: /UNIX/ },
      { s: 'BeOS', r: /BeOS/ },
      { s: 'OS/2', r: /OS\/2/ },
      { s: 'Search Bot', r: /(nuhk|Googlebot|Yammybot|Openbot|Slurp|MSNBot|Ask Jeeves\/Teoma|ia_archiver)/ }
  ];
  for (var id in clientStrings) {
      var cs = clientStrings[id];
      if (cs.r.test(nAgt)) {
          os = cs.s;
          break;
      }
  }
  var osVersion = unknown;
  if (/Windows/.test(os)) {
      osVersion = /Windows (.*)/.exec(os)[1];
      os = 'Windows';
  }
  switch (os) {
      case 'Mac OS X':
          osVersion = /Mac OS X (10[\.\_\d]+)/.exec(nAgt)[1];
          break;
      case 'Android':
          osVersion = /Android ([\.\_\d]+)/.exec(nAgt)[1];
          break;
      case 'iOS':
          osVersion = /OS (\d+)_(\d+)_?(\d+)?/.exec(nVer);
          osVersion = osVersion[1] + '.' + osVersion[2] + '.' + (osVersion[3] | 0);
          break;
  }
  var os = os + ' ' + osVersion;
  var  browser = getbrowser;
 var hostName = "";
var ipAddress = await getIPAddress();
return {os, browser, hostName, ipAddress, localTime, localDate};
      }
        var getIPAddress = async function () {
        const ipInfo = await fetch("https://api.ipify.org/?format=json");
        console.log(ipInfo);
        const data = await ipInfo.json();
        return data.ip;
      };
</script>