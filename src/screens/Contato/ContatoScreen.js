import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, TouchableOpacity, View, Image } from "react-native"; 
import { SafeAreaView } from "react-native-safe-area-context";
import { FontAwesome, AntDesign } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function Contato() {

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>Contato</Text>

      <Text>Telefone: (19) 4002-8922</Text>
      <Text>WhatsApp: (19) 99999-9999</Text>
      <Text>Endereço: Campinas - SP</Text>
      <Text>CNPJ: 12.345.678/0001-99</Text>

    </View>
  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center"
  },

  titulo: {
    fontSize: 25,
    marginBottom: 20
  }

});