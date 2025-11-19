import { httpHandler } from "@/libs/classes/HttpHandler";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function Index() {

  const [countries, setCountries] = useState<any[] | null>(null)

  useEffect(() => {
    const getAllCountries = async () => {
      const response = await httpHandler.get("https://restcountries.com/v3.1/all?fields=name,flags")
      setCountries(response);
    }
    getAllCountries()
  }, [])

  return (
    <SafeAreaView>
      <ScrollView style={styles.main}>
        <View style={styles.countryContainer}>
          {countries ? countries.map(country => (
            <View key={country.name.common}>
              <Image
                style={styles.countryFlag}
                aria-label={country.name.common}
                alt={country.flags.svg}
                source={{
                uri: country.flags.png  
              }}/>
              <Text>{country.name.common}</Text>
            </View>
          )) : (
            <View>
              <Text>No countries found.</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  main: {
    padding: 20
  },
  countryContainer: {
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 76
  },
  countryFlag: {
    width: 32,
    height: "auto"
  }
})
