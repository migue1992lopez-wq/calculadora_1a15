import React, {useState} from 'react';
import {View, Text, TextInput, Button} from 'react-native';

export default function App() {

const [numero,setNumero]=useState("");
const [resultado,setResultado]=useState("");

const calcular=()=>{

let n=parseInt(numero);
let suma=0;

for(let i=1;i<=10;i++){

suma=suma+(n*i);

}

setResultado("Resultado: "+suma);

}

return(

<View style={{marginTop:100,padding:20}}>

<Text>Ingrese número</Text>

<TextInput
borderWidth={1}
value={numero}
onChangeText={setNumero}
/>

<Button title="Calcular" onPress={calcular}/>

<Text>{resultado}</Text>

</View>

);

}