import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { BannerAd, BannerAdSize, TestIds } from "react-native-google-mobile-ads";
import { useEffect } from "react";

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


export default function JokeScreen() {
  const { id } = useLocalSearchParams();
  const joke = jokes[Number(id)];
  const router = useRouter();

  const bannerAdUnitId = __DEV__ 
    ? TestIds.BANNER 
    : "ca-app-pub-9182229557392806/9924310063";

  useEffect(() => {
    console.log("🧪 BANNER UNIT ID:", bannerAdUnitId);
    console.log("🧪 __DEV__:", __DEV__);
  }, []);

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
        <Text style={styles.backText}>⬅ Back</Text>
      </TouchableOpacity>

      <Text style={styles.heading}>Joke {Number(id) + 1}</Text>
      <Text style={styles.joke}>{joke}</Text>

      {/* DEBUG TEXT */}
      <Text style={{ fontSize: 12, color: "gray", marginTop: 10 }}>
        Banner ID: {bannerAdUnitId.slice(0, 20)}...
      </Text>

      <View style={{ marginTop: 40, minHeight: 50, borderWidth: 1, borderColor: "black" }}>
        <BannerAd
          unitId={bannerAdUnitId}
          size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
          requestOptions={{ requestNonPersonalizedAdsOnly: true }}
          onAdLoaded={() => console.log("✅ AD LOADED!")}
          onAdFailedToLoad={(error) => console.log("❌ AD FAILED:", error)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60, backgroundColor: "#fff" },
  backBtn: { backgroundColor: "#0786f4", padding: 12, borderRadius: 8, marginBottom: 20, alignSelf: "flex-start" },
  backText: { color: "#fff", fontSize: 18 },
  heading: { fontSize: 22, fontWeight: "bold", marginBottom: 16 },
  joke: { fontSize: 20, lineHeight: 30 },
});
