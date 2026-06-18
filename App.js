import { StyleSheet, Text, View } from "react-native";
import { useEffect, useState } from "react";

import axios from "axios";

import { Picker } from "@react-native-picker/picker";

export default function App() {
  //ta tudo aqui
  const [country, setCountry] = useState([]);
  //selecionando um pais, cidade e ano
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedYear, setSelectedYear] = useState("");

  const cities = country.filter((item) => item.country === selectedCountry);
  const cityData = country.find(
    (item) => item.country === selectedCountry && item.city === selectedCity,
  );

  const years = cityData?.populationCounts || [];

  const populationData = years.find((item) => item.year === selectedYear);
  async function fetchProducts() {
    try {
      const response = await axios.get(
        "https://countriesnow.space/api/v0.1/countries/population/cities",
      );

      setCountry(response.data.data);
      console.log(response.data.data);
    } catch (error) {
      console.log("erro ao buscar pais");
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  const countriesNames = country.map((item) => {
    return item.country;
  });

  const uniqueCountries = Array.from(new Set(countriesNames));

  return (
    <View style={styles.container}>
      <View style={styles.selecao}>
        <Text style={styles.titulo}>População de cidades</Text>
        <Picker
          style={styles.picker}
          selectedValue={selectedCountry}
          onValueChange={(itemValue) => setSelectedCountry(itemValue)}
        >
          <Picker.Item label="Selecione um país" value="" />

          {uniqueCountries.map((pais) => (
            <Picker.Item key={pais} label={pais} value={pais} />
          ))}
        </Picker>
        {/* ---------------------------------------------- */}
        <Picker
          style={styles.picker}
          selectedValue={selectedCity}
          onValueChange={(itemValue) => setSelectedCity(itemValue)}
        >
          <Picker.Item label="Selecione uma cidade" value="" />

          {cities.map((item) => (
            <Picker.Item key={item.city} label={item.city} value={item.city} />
          ))}
        </Picker>
        {/* ---------------------------------------------- */}

        <Picker
          style={styles.picker}
          selectedValue={selectedYear}
          onValueChange={(itemValue) => setSelectedYear(itemValue)}
        >
          <Picker.Item label="Selecione um ano" value="" />

          {years.map((item) => (
            <Picker.Item
              style={styles.j}
              key={item.year}
              label={item.year}
              value={item.year}
            />
          ))}
        </Picker>
        {/* -------------------------------------------------- */}
        {/* pais selecionado  */}
        {populationData && (
          <View>
            <Text style={styles.pop}>População: {populationData.value}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 2,
    padding: 40,
    backgroundColor: "#C7D9E5",
    alignItems: "center",
  },
  text: {
    fontSize: 10,
    color: "#ff7878ff",
  },
  titulo: {
    fontSize: 30,
    textAlign: "center",
    alignItems: "center",
    marginBottom: 50,
    color: "#2F4157",
    fontWeight: "bold",
    backgroundColor: "#F4EFEB",
    width: 300,
    borderRadius: 30,
  },
  picker: {
    height: 45,
    width: 250,
    fontSize: 20,
    textAlign: "center",
    marginBottom: 10,
    backgroundColorcolor: "#F4EFEB",
    color: "#2F4157",
    borderRadius: 15,
  },
  selecao: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  pop: {
    fontSize: 22,
    backgroundColor: "#F4EFEB",
    borderRadius: 10,
    height: 35,
    width: 260,
    textAlign: "center",
    fontWeight: "bold",

    marginTop: 15,
  },
  j: {
    fontSize: 10,
    width: 100,
  },
});
