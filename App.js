import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [tarefa, setTarefa] = useState('');
  const [tarefas, setTarefas] = useState([]);

  useEffect(() => {
    carregarTarefas();
  }, []);

  const carregarTarefas = async () => {
    try {
      const tarefasSalvas = await AsyncStorage.getItem('tarefas');
      if (tarefasSalvas) {
        setTarefas(JSON.parse(tarefasSalvas));
      }
    } catch (error) {
      console.log('Erro ao carregar tarefas:', error);
    }
  };

  const salvarTarefas = async (novasTarefas) => {
    try {
      await AsyncStorage.setItem('tarefas', JSON.stringify(novasTarefas));
    } catch (error) {
      console.log('Erro ao salvar tarefas:', error);
    }
  };

  const adicionarTarefa = async () => {
    if (tarefa.trim() === '') {
      Alert.alert('Erro', 'Digite uma tarefa!');
      return;
    }

    const novaTarefa = {
      id: Date.now().toString(),
      texto: tarefa.trim(),
    };

    const novasTarefas = [...tarefas, novaTarefa];
    setTarefas(novasTarefas);
    await salvarTarefas(novasTarefas);
    setTarefa('');
  };

  const excluirTarefa = async (id) => {
    const novasTarefas = tarefas.filter(item => item.id !== id);
    setTarefas(novasTarefas);
    await salvarTarefas(novasTarefas);
  };

  const limparTudo = async () => {
    setTarefas([]);
    await AsyncStorage.removeItem('tarefas');
  };

  const renderTarefa = ({ item }) => (
    <View style={styles.tarefaContainer}>
      <Text style={styles.tarefaTexto}>{item.texto}</Text>
      <TouchableOpacity 
        style={styles.botaoExcluir}
        onPress={() => excluirTarefa(item.id)}
      >
        <Text style={styles.textoExcluir}>X</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Tarefas 📝</Text>
      
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Digite uma tarefa..."
          value={tarefa}
          onChangeText={setTarefa}
        />
        <TouchableOpacity style={styles.botaoAdicionar} onPress={adicionarTarefa}>
          <Text style={styles.textoBotao}>Adicionar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.limparContainer}>
        {tarefas.length > 0 && (
          <TouchableOpacity style={styles.botaoLimpar} onPress={limparTudo}>
            <Text style={styles.textoBotao}>Limpar Tudo</Text>
          </TouchableOpacity>
        )}
      </View>

      {tarefas.length === 0 ? (
        <Text style={styles.mensagemVazia}>Nenhuma tarefa adicionada ainda!</Text>
      ) : (
        <View style={styles.listaContainer}>
          <FlatList 
          data={tarefas}
          renderItem={renderTarefa}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.lista}
        />
           </View>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#cccccc',
    padding: 20,
    paddingTop: 50,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: 'red',
  },
  inputContainer: {
    flexDirection: 'column',
    gap: 15,
    marginBottom: 20,
    alignItems: 'center',
  },
  limparContainer: {
    alignItems: 'center',
  },
  input: {
    borderWidth: 1,
    width: '80%',
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  botaoAdicionar: {
    backgroundColor: '#007AFF',
    padding: 10,
    borderRadius: 8,
    justifyContent: 'center',
    width: '50%',
    alignItems: 'center',
  },
  botaoLimpar: {
    backgroundColor: '#FF3B30',
    padding: 10,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: 'center',
    width: '40%',
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
  },
  listaContainer: {
    alignItems: 'center',
  },
  lista: {
    width: 350,
  },
  tarefaContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 10,
  },
  tarefaTexto: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  botaoExcluir: {
    backgroundColor: '#FF3B30',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoExcluir: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  mensagemVazia: {
    textAlign: 'center',
    fontSize: 16,
    color: '#999',
    marginTop: 20,
  },
});