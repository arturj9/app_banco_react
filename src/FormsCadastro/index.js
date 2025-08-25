import React, { Component } from 'react';
import { StyleSheet, View, Text, TextInput, Switch } from 'react-native';
import Botao from '../Botao';
import { Picker } from '@react-native-picker/picker';
import Slider from '@react-native-community/slider';

class FormsCadastro extends Component {
  constructor(props) {
    super(props);
    this.sexoList = ['masculino', 'feminino', 'outro'];
    this.minLimite = 100;
    this.maxLimite = 10000;
    this.state = {
      nome: '',
      idade: '',
      sexo: this.sexoList[0],
      limiteSolicitado: (this.minLimite + this.maxLimite) / 2,
      estudante: false,
    };
    this.solicitarCadastro = this.solicitarCadastro.bind(this);
  }
  solicitarCadastro() {
    if (this.validarNome() && this.validarIdade()) {
      alert(`
        Cadastro Solicitado!\n
        Nome: ${this.state.nome}\n
        Idade: ${this.state.idade}\n
        Sexo: ${this.state.sexo}\n
        Limite Solicitado: R$ ${this.state.limiteSolicitado}\n
        Estudante: ${this.state.estudante ? 'Sim' : 'Não'}
      `);
    }
  }
  validarNome() {
    const { nome } = this.state;
    if (nome.trim() === '') {
      alert('Nome é obrigatório');
      return false;
    }
    return true;
  }
  validarIdade() {
    const { idade } = this.state;
    if (idade.trim() === '') {
      alert('Idade é obrigatória');
      return false;
    }
    if (typeof parseInt(idade) !== 'number' || isNaN(parseInt(idade))) {
      alert('Idade deve ser um número');
      return false;
    }
    if (parseInt(idade) <= 0) {
      alert('Idade deve ser maior que zero');
      return false;
    }
    if (parseInt(idade) < 18) {
      alert('Idade deve ser maior ou igual a 18');
      return false;
    }
    return true;
  }
  render() {
    let sexoItems = this.sexoList.map((sexo, index) => {
      return (
        <Picker.Item
          key={index}
          label={sexo[0].toLocaleUpperCase() + sexo.slice(1)}
          value={sexo}
        />
      );
    });
    return (
      <View style={styles.container}>
        <View style={styles.area}>
          <Text style={styles.label}>Nome</Text>
          <TextInput
            style={styles.input}
            onChangeText={texto => this.setState({ nome: texto })}
            value={this.state.nome}
          />
        </View>
        <View style={styles.area}>
          <Text style={styles.label}>Idade</Text>
          <TextInput
            style={styles.input}
            onChangeText={(texto) => {
              if (/^\d*$/.test(texto)) {
                this.setState({ idade: texto });
              } else {
                this.setState({ idade: this.state.idade });
              }
            }}
            value={this.state.idade}
          />
        </View>
        <View style={styles.area}>
          <Text style={styles.label}>Sexo</Text>
          <View style={styles.picker}>
            <Picker
              selectedValue={this.state.sexo}
              onValueChange={itemValue => this.setState({ sexo: itemValue })}
            >
              {sexoItems}
            </Picker>
          </View>
        </View>
        <View style={styles.area}>
          <Text style={styles.label}>Limite</Text>
          <Slider
            value={this.state.limiteSolicitado}
            onValueChange={(valor) => this.setState({ limiteSolicitado: parseInt(valor) })}
            minimumValue={this.minLimite}
            maximumValue={this.maxLimite}
            thumbTintColor="#8400ffff"
            minimumTrackTintColor="#8400ffff"
            maximumTrackTintColor="#000000"
          />
          <Text>R$ {this.state.limiteSolicitado}</Text>
        </View>
        <View style={styles.area}>
          <Text style={styles.label}>Estudante</Text>
          <Switch
            value={this.state.estudante}
            onValueChange={novoValor => this.setState({ estudante: novoValor })}
            thumbColor="#f8e9a6ff"
            style={{ width: 50 }}
          />
        </View>
        <View style={[styles.area, styles.areaBotao]}>
          <Botao texto="Solicitar" onAction={this.solicitarCadastro} />
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 20,
  },
  area: {
    justifyContent: 'center',
    marginHorizontal: 24,
  },
  areaBotao: {
    alignItems: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  input: {
    height: 40,
    borderWidth: 1,
    borderColor: '#222',
    fontSize: 16,
    padding: 10,
    borderRadius: 10,
  },
  picker: {
    borderWidth: 1,
    borderRadius: 10,
    backgroundColor: '#fff',
  },
});

export default FormsCadastro;
