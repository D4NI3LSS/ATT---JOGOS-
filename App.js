import { useState, useEffect } from 'react';
import { Text, View, FlatList } from 'react-native';

export default function App() {
  const [jogos, setJogos] = useState([]);

  useEffect(() => {
    async function buscarJogos() {
      const resposta = await fetch('https://www.freetogame.com/api/games');
      const dados = await resposta.json();
      setJogos(dados);
    }
    buscarJogos();
  }, []);

  return (
    <View>
      <Text>Jogos:</Text>
      <FlatList
        data={jogos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View>
            <Text>Título: {item.title}</Text>
            <Text>Descrição: {item.short_description}</Text>
          </View>
        )}
      />
    </View>
  );
}