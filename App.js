import React, { Component } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Header from './src/Header';
import FormsCadastro from './src/FormsCadastro';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
  render() {
    return (
      <View style={styles.container}>
        <Header />
        <FormsCadastro />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#9e48ee57',
  },
});

export default App;
