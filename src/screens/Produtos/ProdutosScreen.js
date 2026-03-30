import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, TouchableOpacity, View, Image, Alert, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";

export default function Produtos() {

  const [qtd1, setQtd1] = useState(1);
  const [qtd2, setQtd2] = useState(1);
  const [qtd3, setQtd3] = useState(1);
  const [qtd4, setQtd4] = useState(1);
  const [qtd5, setQtd5] = useState(1);

  function adicionar(produto, quantidade) {
    Alert.alert(produto + " adicionado ao carrinho\nQuantidade: " + quantidade);
  }

  return (

    <SafeAreaView style={{flex:1}}>

    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.titulo}>Produtos</Text>


<View style={styles.produto}>

<View style={styles.info}>
<Image
source={require("../../../assets/adidas1.jpg")}
style={styles.img}
/>

<View>
<Text>Tênis Abidas</Text>
<Text>Valor: R$ 500</Text>
<Text>PIX: R$ 450</Text>

<View style={styles.quantidade}>

<TouchableOpacity
style={styles.qtdBtn}
onPress={() => qtd1 > 1 && setQtd1(qtd1 - 1)}
>
<Text>-</Text>
</TouchableOpacity>

<Text style={styles.qtdTexto}>{qtd1}</Text>

<TouchableOpacity
style={styles.qtdBtn}
onPress={() => setQtd1(qtd1 + 1)}
>
<Text>+</Text>
</TouchableOpacity>

</View>

</View>
</View>

<TouchableOpacity
style={styles.botao}
onPress={() => adicionar("Tênis Abidas", qtd1)}
>
<Text style={styles.botaoTexto}>Adicionar</Text>
</TouchableOpacity>

</View>

<View style={styles.produto}>

<View style={styles.info}>
<Image
source={require("../../../assets/adidas3.jpg")}
style={styles.img}
/>

<View>
<Text>Camiseta Abidas</Text>
<Text>Valor: R$ 120</Text>
<Text>PIX: R$ 100</Text>

<View style={styles.quantidade}>

<TouchableOpacity
style={styles.qtdBtn}
onPress={() => qtd2 > 1 && setQtd2(qtd2 - 1)}
>
<Text>-</Text>
</TouchableOpacity>

<Text style={styles.qtdTexto}>{qtd2}</Text>

<TouchableOpacity
style={styles.qtdBtn}
onPress={() => setQtd2(qtd2 + 1)}
>
<Text>+</Text>
</TouchableOpacity>

</View>

</View>
</View>

<TouchableOpacity
style={styles.botao}
onPress={() => adicionar("Camiseta Abidas", qtd2)}
>
<Text style={styles.botaoTexto}>Adicionar</Text>
</TouchableOpacity>

</View>


<View style={styles.produto}>

<View style={styles.info}>
<Image
source={require("../../../assets/adidas4.jpg")}
style={styles.img}
/>

<View>
<Text>Mochila Abidas</Text>
<Text>Valor: R$ 200</Text>
<Text>PIX: R$ 180</Text>

<View style={styles.quantidade}>

<TouchableOpacity
style={styles.qtdBtn}
onPress={() => qtd3 > 1 && setQtd3(qtd3 - 1)}
>
<Text>-</Text>
</TouchableOpacity>

<Text style={styles.qtdTexto}>{qtd3}</Text>

<TouchableOpacity
style={styles.qtdBtn}
onPress={() => setQtd3(qtd3 + 1)}
>
<Text>+</Text>
</TouchableOpacity>

</View>

</View>
</View>

<TouchableOpacity
style={styles.botao}
onPress={() => adicionar("Mochila Abidas", qtd3)}
>
<Text style={styles.botaoTexto}>Adicionar</Text>
</TouchableOpacity>

</View>


<View style={styles.produto}>

<View style={styles.info}>
<Image
source={require("../../../assets/adidas2.jpg")}
style={styles.img}
/>

<View>
<Text>Boné Abidas</Text>
<Text>Valor: R$ 90</Text>
<Text>PIX: R$ 80</Text>

<View style={styles.quantidade}>

<TouchableOpacity
style={styles.qtdBtn}
onPress={() => qtd4 > 1 && setQtd4(qtd4 - 1)}
>
<Text>-</Text>
</TouchableOpacity>

<Text style={styles.qtdTexto}>{qtd4}</Text>

<TouchableOpacity
style={styles.qtdBtn}
onPress={() => setQtd4(qtd4 + 1)}
>
<Text>+</Text>
</TouchableOpacity>

</View>

</View>
</View>

<TouchableOpacity
style={styles.botao}
onPress={() => adicionar("Boné Abidas", qtd4)}
>
<Text style={styles.botaoTexto}>Adicionar</Text>
</TouchableOpacity>

</View>

<View style={styles.produto}>

<View style={styles.info}>
<Image
source={require("../../../assets/adidas5.jpg")}
style={styles.img}
/>

<View>
<Text>Jaqueta Abidas</Text>
<Text>Valor: R$ 300</Text>
<Text>PIX: R$ 270</Text>

<View style={styles.quantidade}>

<TouchableOpacity
style={styles.qtdBtn}
onPress={() => qtd5 > 1 && setQtd5(qtd5 - 1)}
>
<Text>-</Text>
</TouchableOpacity>

<Text style={styles.qtdTexto}>{qtd5}</Text>

<TouchableOpacity
style={styles.qtdBtn}
onPress={() => setQtd5(qtd5 + 1)}
>
<Text>+</Text>
</TouchableOpacity>

</View>

</View>
</View>

<TouchableOpacity
style={styles.botao}
onPress={() => adicionar("Jaqueta Abidas", qtd5)}
>
<Text style={styles.botaoTexto}>Adicionar</Text>
</TouchableOpacity>

</View>

    </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

container:{
padding:20
},

titulo:{
fontSize:25,
marginBottom:20,
textAlign:"center"
},

produto:{
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
marginBottom:25,
borderBottomWidth:1,
borderBottomColor:"#ddd",
paddingBottom:10
},

info:{
flexDirection:"row",
alignItems:"center"
},

img:{
width:80,
height:80,
marginRight:10
},

quantidade:{
flexDirection:"row",
alignItems:"center",
marginTop:5
},

qtdBtn:{
backgroundColor:"#ddd",
padding:5,
width:30,
alignItems:"center",
borderRadius:5
},

qtdTexto:{
marginHorizontal:10,
fontSize:16
},

botao:{
backgroundColor:"#000000",
paddingVertical:10,
paddingHorizontal:15,
borderRadius:5
},

botaoTexto:{
color:"white",
fontWeight:"bold"
}

});