import React, { Component } from 'react';
import { StyleSheet, View, Text } from 'react-native';

class Header extends Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
  render() {
    return <View style={styles.container}>
      <Text style={styles.title}>Banco React</Text>
    </View>;
  }
}

const styles = StyleSheet.create({
  container: {
    height:48,
    backgroundColor: '#f8e9a6ff',
    borderBottomEndRadius: 24,
    borderBottomStartRadius: 24,
  },
  title:{
    color:'#8400ffff',
    fontSize: 32,
    textAlign:'center',
    fontWeight: 'bold',
  }
});

export default Header;
