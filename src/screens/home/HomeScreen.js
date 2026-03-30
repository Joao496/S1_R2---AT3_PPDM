import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, TouchableOpacity, View, Image } from "react-native"; 
import { SafeAreaView } from "react-native-safe-area-context";
import { FontAwesome, AntDesign } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function home({ navigation }) {
  return (
    <View style={styles.container}>

      <Image
        source={require("../../../assets/unnamed.jpg")}
        style={styles.logo}
      />

      <Text style={styles.titulo}>Abidas Store</Text>

      <Text style={styles.descricao}>
        A Abidas Store é uma empresa fictícia especializada na venda de 
        roupas, calçados e acessórios esportivos. Nosso objetivo é oferecer 
        produtos de alta qualidade que trazem conforto, tecnologia e estilo 
        para atletas e amantes do esporte. Trabalhamos com os melhores 
        materiais para garantir desempenho e durabilidade em cada produto.
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate("Produtos")}
      >
        <Text style={styles.textoBotao}>Ver Produtos</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate("Contato")}
      >
        <Text style={styles.textoBotao}>Contato</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#fff"
  },

  logo: {
    width: 220,
    height: 120,
    resizeMode: "contain",
    marginBottom: 20
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 15
  },

  descricao: {
    textAlign: "center",
    fontSize: 12,
    marginBottom: 30
  },

  botao: {
    backgroundColor: "black",
    padding: 12,
    width: 200,
    alignItems: "center",
    borderRadius: 8,
    marginTop: 10
  },

  textoBotao: {
    color: "white",
    fontSize: 16
  }

});