import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import PagerView from 'react-native-pager-view';

const MyPagerView = () => {
  return (
    <PagerView style={styles.pagerView} initialPage={0}>
      <View key="1" style={styles.page}>
        <Text>I love frontend development</Text>
      </View>
      <View key="2" style={styles.page}>
        <Text>I love backend development</Text>
      </View>
      <View key="3" style={styles.page}>
        <Text>I love full stack development</Text>
      </View>
    </PagerView>
  );
};

const styles = StyleSheet.create({
  pagerView: {
    flex: 1,
  },
  page: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default MyPagerView;