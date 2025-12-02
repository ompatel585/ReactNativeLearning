// import { View, Text, TouchableOpacity, FlatList, StyleSheet } from "react-native";
// import { Link } from "expo-router";
// import { BannerAd, BannerAdSize, TestIds } from "react-native-google-mobile-ads";
// import { useEffect } from "react";

// const jokes: string[] = [
//   "[translate:પહેલો જોક] વકીલ: ઘરે શું કામ કરતો? દંડ elastics વાળા: બાસ બાસ, હાથમાં દંડ elastics પકડતો છું અને ગપસાપ કરતો છું! 😂",
//   "[translate:બફાડ] સ્કૂલમાં: ટીસરની ટોપી જોઈને બચ્ચો બોલ્યા, 'આ ટોપી તો વિચારતા વિચારતા હટાવી છે.' 😎",
//   "[translate:મિત્રો વચ્ચે] એક મિત્ર બીજા પ્લાન કરતો, 'શુક્રવાર રાતથી શરૂઆત કર, આમ તો રવિવારે ઊંઘ આવે!' 😴",
//   "[translate:લાઇફ હૅક] પત્ની પતિને: જો હું શરમાવું તો તું શું કરિશે? પતિ: હું પણ શરમાવું! 😅",
//   "[translate:કાર્યાલય] બોસ: કામ પૂરું થયું? કર્મચારી: હા બોસ, બાકી USB ફોર્મેટ થઈ રહ્યો છે! 🙈",
//   "[translate:મિત્રો] એક મિત્ર બોલ્યો, 'માં ક્યાં જવું? ઘરમાં Netflix છે, છતાં ક્યારેય બોર નથી થતું!' 📺",
//   "[translate:ડૉક્ટર] ડૉક્ટર: તમારું ખૂન શુદ્ધ છે. દર્દી: શેને કારણે? ડૉક્ટર: તમારા jokes સાંભળીને જીભ ઘાય રાખ્યાં હતી. 😂",
//   "[translate:ફની પ્રેમ] પ્રેમી: હું તને કેટલી બધી લાઈક કરું? પ્રેમિકા: જેમ તું Wi-Fiદી વારંવાર disconnect થાય! 😁",
//   "[translate:સરસ ચુપ્ડ] માતા: તમારું કમરૂ ટકા છે? દીકરો: બસ Wi-Fi જો પણ પડવાનું હોઈ 😜",
//   "[translate:સ્કૂલ] ટીસર: હેં, તું કેટલા ગુણ મેળવ્યો? વિદ્યાર્થી: બાસ એટલા કે મમ્મી ના નજરીએ મજા આવે! 🤣",
// ];


// export default function HomeScreen() {
//   const bannerAdUnitId = __DEV__ 
//     ? TestIds.BANNER 
//     : "ca-app-pub-9182229557392806/9924310063";

//   useEffect(() => {
//     console.log("🏠 HOME BANNER ID:", bannerAdUnitId);
//   }, []);

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Gujarati Jokes 😄</Text>
      
//       <FlatList
//         data={jokes}
//         keyExtractor={(_, index) => index.toString()}
//         contentContainerStyle={styles.listContainer}
//         renderItem={({ index }) => (
//           <Link href={{ pathname: "/joke", params: { id: index } }} asChild>
//             <TouchableOpacity style={styles.button}>
//               <Text style={styles.btnText}>Joke {index + 1}</Text>
//             </TouchableOpacity>
//           </Link>
//         )}
//         ListFooterComponent={
//           <View style={styles.bannerContainer}>
//             <BannerAd
//               unitId={bannerAdUnitId}
//               size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
//               requestOptions={{ requestNonPersonalizedAdsOnly: true }}
//               onAdLoaded={() => console.log("🏠 HOME AD LOADED!")}
//               onAdFailedToLoad={(error) => console.log("🏠 HOME AD FAILED:", error)}
//             />
//           </View>
//         }
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { 
//     flex: 1, 
//     padding: 20, 
//     paddingTop: 60, 
//     backgroundColor: "#fff" 
//   },
//   title: { 
//     fontSize: 24, 
//     fontWeight: "bold", 
//     marginBottom: 20, 
//     textAlign: "center" 
//   },
//   listContainer: {
//     paddingBottom: 20, // Extra space for banner
//   },
//   bannerContainer: {
//     paddingVertical: 10,
//     alignItems: "center",
//     // Let BannerAd handle its own sizing perfectly
//   },
//   button: { 
//     backgroundColor: "#0786f4", 
//     padding: 18, 
//     marginVertical: 8, 
//     borderRadius: 8 
//   },
//   btnText: { 
//     color: "#fff", 
//     fontSize: 18, 
//     textAlign: "center" 
//   },
// });

import { View, Text, TouchableOpacity, FlatList, StyleSheet, BackHandler } from "react-native";
import { Link, useRouter } from "expo-router";
import { BannerAd, BannerAdSize, InterstitialAd, AdEventType, TestIds } from "react-native-google-mobile-ads";
import { useEffect, useState, useRef } from "react";

const jokes: string[] = [
  "[translate:પતિ: આજે શું ખાસ બનાવું? પત્ની: તારી જાત. પતિ: સારું, બનજે તો! 😂]",
  "[translate: વિદ્યાર્થીઓ: બીજ ફીલો. ટીછર: સાવધાન, બીજ ન ફૂલતું! 😎]",
  "[translate: દલાલ: જ્યાં સાવચેતી તત્કાળ ડોલર આવે છે. મિત્રો: તારી ખબર નથી! 😴]",
  "[translate: પત્ની: મારે શરમ આવે છે. પતિ: કેમ? પત્ની: તું પણ શરમાવતો નથી! 😅]",
  "[translate: બોસ: કામ પૂરું થયું? કર્મચારી: બોસ, USB ફોર્મેટ થઈ રહ્યું છે! 🙈]",
  "[translate: મિત્ર: Netflix ખૂબ છે. હું: હા, ઘરમાં મજા છે! 📺]",
  "[translate: ડોકટર: તમારું હ્રદય સારું છે. દર્દી: નામ શું? ડોકટર: તમારું જોક્સ! 😂]",
  "[translate: પ્રેમી: તને કેટલા પ્રેમ કરું? પ્રેમિકા: Wi-Fi જેટલું! 😁]",
  "[translate: માતા: કમરૂ કેટલું છે? દીકરો: Wi-Fi જેવી સંકેતગત તકલીફ! 😜]",
  "[translate: ટીછર: ગુણ કેટલા? વિદ્યાર્થી: મમ્મીની ખુશી માટે પૂરતા! 🤣]",
];


// Interstitial Ad setup with test ID and real ID
const interstitialUnitId = __DEV__
  ? TestIds.INTERSTITIAL
  : "ca-app-pub-9182229557392806/7265537612";

const interstitial = InterstitialAd.createForAdRequest(interstitialUnitId, {
  requestNonPersonalizedAdsOnly: true,
});

export default function HomeScreen() {
  const bannerAdUnitId = __DEV__
    ? TestIds.BANNER
    : "ca-app-pub-9182229557392806/9924310063";

  const router = useRouter();
  const [loaded, setLoaded] = useState(false);
  const backHandlerRef = useRef<{ remove: () => void } | null>(null);

  // SINGLE CORRECTED useEffect - handles ALL interstitial events + reload
  useEffect(() => {
    console.log("🔵 Loading interstitial ad with ID:", interstitialUnitId);

    const unsubscribeLoaded = interstitial.addAdEventListener(AdEventType.LOADED, () => {
      setLoaded(true);
      console.log(`🎯 Interstitial LOADED: ${interstitialUnitId}`);
    });

    const unsubscribeError = interstitial.addAdEventListener(AdEventType.ERROR, (error) => {
      console.log(`⚠️ Interstitial ERROR (${interstitialUnitId}):`, error);
      setLoaded(false);
    });

    const unsubscribeClosed = interstitial.addAdEventListener(AdEventType.CLOSED, () => {
      console.log(`🟠 Interstitial CLOSED: ${interstitialUnitId} → RELOADING...`);
      setLoaded(false);
      // Reload new ad immediately after close
      setTimeout(() => interstitial.load(), 500);
    });

    // Initial load
    interstitial.load();

    return () => {
      unsubscribeLoaded();
      unsubscribeError();
      unsubscribeClosed();
    };
  }, []); // Runs ONCE on mount only

  // BackHandler for showing interstitial on back press
  useEffect(() => {
    const backAction = () => {
      console.log(`🔙 Back pressed. Interstitial loaded? ${loaded}`);
      
      if (loaded) {
        console.log(`🟢 SHOWING interstitial: ${interstitialUnitId}`);
        interstitial.show();
      } else {
        console.log("🚫 Interstitial NOT loaded, back immediately");
        router.back();
      }
      return true; // Block default back
    };

    backHandlerRef.current = BackHandler.addEventListener("hardwareBackPress", backAction);

    return () => {
      backHandlerRef.current?.remove();
    };
  }, [loaded, router]);

  // Initial IDs log
  useEffect(() => {
    console.log("🏠 BANNER ID:", bannerAdUnitId);
    console.log("🏠 INTERSTITIAL ID:", interstitialUnitId);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gujarati Jokes 😄</Text>

      <FlatList
        data={jokes}
        keyExtractor={(_, index) => index.toString()}
        contentContainerStyle={styles.listContainer}
        renderItem={({ index }) => (
          <Link href={{ pathname: "/joke", params: { id: index } }} asChild>
            <TouchableOpacity style={styles.button}>
              <Text style={styles.btnText}>Joke {index + 1}</Text>
            </TouchableOpacity>
          </Link>
        )}
        ListFooterComponent={
          <View style={styles.bannerContainer}>
            <BannerAd
              unitId={bannerAdUnitId}
              size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
              requestOptions={{ requestNonPersonalizedAdsOnly: true }}
              onAdLoaded={() => console.log("🏠 BANNER LOADED!")}
              onAdFailedToLoad={(error) => console.log("🏠 BANNER FAILED:", error)}
            />
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  listContainer: { paddingBottom: 20 },
  bannerContainer: { paddingVertical: 10, alignItems: "center" },
  button: { backgroundColor: "#0786f4", padding: 18, marginVertical: 8, borderRadius: 8 },
  btnText: { color: "#fff", fontSize: 18, textAlign: "center" },
});

