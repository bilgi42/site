export const TRACKER = 'https://tracker.vendetta.rocks';

/** Builds the patcher was checked against, newest first. Newer ones are offered too, and the patcher refuses if its anchors moved. */
export const VERIFIED: readonly number[] = [357200, 356207];

export const DENSITIES = [
   { name: 'ldpi', dpi: 120 },
   { name: 'mdpi', dpi: 160 },
   { name: 'hdpi', dpi: 240 },
   { name: 'xhdpi', dpi: 320 },
   { name: 'xxhdpi', dpi: 480 },
   { name: 'xxxhdpi', dpi: 640 },
] as const;

export type Density = (typeof DENSITIES)[number];

export const LANGUAGES = [
   'en',
   'ar',
   'bg',
   'cs',
   'da',
   'de',
   'el',
   'es',
   'fi',
   'fr',
   'hi',
   'hr',
   'hu',
   'id',
   'it',
   'ja',
   'ko',
   'lt',
   'nl',
   'no',
   'pl',
   'pt',
   'ro',
   'ru',
   'sv',
   'th',
   'tr',
   'uk',
   'vi',
   'zh',
] as const;

/** The ABIs with a loader build (sunbird's scripts/site.nu). The loader goes in first, under its name in the APK. */
export const ABIS = [
   {
      name: 'arm64',
      split: 'config.arm64_v8a',
      libraries: {
         'libplm.so': '/plugins/libphoenix-android-arm64.so',
         'libshadowhook_nothing.so': '/plugins/libshadowhook_nothing-arm64.so',
      },
   },
   {
      name: 'armv7',
      split: 'config.armeabi_v7a',
      libraries: {
         'libplm.so': '/plugins/libphoenix-android-armv7.so',
         'libshadowhook_nothing.so': '/plugins/libshadowhook_nothing-armv7.so',
      },
   },
] as const;

export type Abi = (typeof ABIS)[number];

export const FRIDA = {
   gadget: '/plugins/frida-gadget-17.27.4-android-arm64.so.gz',
   bootstrap: '/plugins/frida-bootstrap.js',
   example: '/plugins/frida-example.js',
} as const;

/** The iOS loader the IPA patcher adds, built by sunbird's ios workflow. */
export const IOS_LOADER = '/plugins/libphoenix-ios.dylib';

/** A third-party mirror of Discord builds. Each file's SHA-256 comes from its SHA256SUMS. */
export const MIRROR = 'https://dl.redeem.saarland';

export const MIRRORED: Readonly<Record<string, string>> = {
   'android/357200/base.apk': '1f3876502a004bbc7533bd21cf6b724350b191d92d4e3eb907f0a80db7ee9922',
   'android/357200/config.arm64_v8a.apk':
      '51b92e03be15e94bbd5c3fcda5f38a3adfed29b47d36cedcbcfbddb3f2575381',
   'android/357200/config.armeabi_v7a.apk':
      '3f862b5c14c1e3d8a162d7011ee11a4a34be173a14d0afd5fc640dfc7877a362',
   'android/357200/config.de.apk':
      '9b7cd9a097df6f4a3b308e337874bf8cb2ed1a5ffddab7adbfc90733e3279793',
   'android/357200/config.en.apk':
      '921826907f170177ba77d4fcd65696fb5d08ec7399642c568a41a441547d8ed3',
   'android/357200/config.hdpi.apk':
      'b74de9651c5170ddccc91401c2b1382bf168812568f89a0ff6dfa23b90491d32',
   'android/357200/config.xxhdpi.apk':
      '509ccd11e8096ea8b8f9016c424e36f8b47e2614b4a7e9eb11f186af00b9a42e',
   'ios/discord-358.0-125070.ipa':
      '3dc2d33a680757bc30d83033e97cc63b828155b755d892bf9a209b7e441a2cf8',
   'desktop/gd033504/macos-arm64.zip':
      '0636d39d28746941e7a8f92e931888370d81e48a426f02cb155fe2bcba79ffee',
   'desktop/gd033504/macos-x64.zip':
      'fb9a8a9e15865905d78ae88c422158e76a853c5fd6a48366af86dca95fcbf936',
   'desktop/gd033504/discord-phoenix-linux-x64.AppImage':
      '340a8c0c2cb2914dbae7f2f2448ae5851bc569dac61bee999da9358e11bf7724',
   'desktop/gd033504/discord-phoenix-linux-arm64.AppImage':
      'fe7e3d0b7ff849b092bcc65237c736cf421796aa61cea661df5037c7caf90de1',
   'desktop/gd033504/windows-x64-setup.exe':
      '99ad256dff7a22e513b7c015e840338e3dae870741c6db2848259089462528f8',
   'desktop/gd033504/windows-arm64-setup.exe':
      '5d3b99fcd3e15a4847772c488fad6fc2917ca8d9dbe12afa30413d30f33971c4',
};

/** The decrypted IPA the iOS patcher was checked against. */
export const IOS_IPA = { version: '358.0', path: 'ios/discord-358.0-125070.ipa' } as const;

export const DESKTOP = [
   { os: 'windows', name: 'Windows x64', path: 'desktop/gd033504/windows-x64-setup.exe' },
   { os: 'windows', name: 'Windows arm64', path: 'desktop/gd033504/windows-arm64-setup.exe' },
   { os: 'linux', name: 'Linux x64', path: 'desktop/gd033504/discord-phoenix-linux-x64.AppImage' },
   {
      os: 'linux',
      name: 'Linux arm64',
      path: 'desktop/gd033504/discord-phoenix-linux-arm64.AppImage',
   },
   { os: 'macos', name: 'macOS arm64', path: 'desktop/gd033504/macos-arm64.zip' },
   { os: 'macos', name: 'macOS Intel', path: 'desktop/gd033504/macos-x64.zip' },
] as const;

export const PACKAGE = 'com.discord';
export const SIDE_LABEL = 'Discord Phoenix';
