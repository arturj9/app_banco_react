import React, { Component } from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

class Botao extends Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
  render() {
    return (
      <TouchableOpacity onPress={()=> this.props.onAction()} style={styles.area}>
        <Text style={styles.texto}>{this.props.texto}</Text>
      </TouchableOpacity>
    );
  }
}

const styles = StyleSheet.create({
  area: {
    backgroundColor: '#8400ffff',
    height: 30,
    width: 120,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  texto: {
    color: '#f8e9a6ff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default Botao;
