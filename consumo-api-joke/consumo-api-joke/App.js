import { StyleSheet, Text, View, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [ piada, setPiada] = useState('Piada (em inglês)');
  const [carregando, setCarregando] = useState(false);


  async function buscarPiadaAsync() {
    try {
      setCarregando(true);
      const response = await fetch(
        'https://official-joke-api.appspot.com/random_joke'
      );
      const dados = await response.json();
      console.log(dados);
      setPiada(dados.setup + " " +dados.punchline);
      setCarregando(false);
    } catch (erro) {
      console.error('Erro:', erro);
    }
  }

  function mostrarInformacoes() {
    if (carregando) {
      return <ActivityIndicator/>
    }
    else {
      return (
        <>
          <Text style={styles.marginBottom10}>{piada}</Text>
          <TouchableOpacity style={styles.button} onPress={buscarPiadaAsync}>
            <Text style={styles.buttonText}>
                Solicitar Piada
            </Text>
          </TouchableOpacity>
        </>
      );
    }
  }

  return (
    <View style={styles.container}>
      {mostrarInformacoes()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
  button: {
    backgroundColor: 'blue',
    width: '50%',
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8
  },
  buttonText: {
    color: 'white'
  },
  marginBottom10: {
    marginBottom: 10
  }
});
