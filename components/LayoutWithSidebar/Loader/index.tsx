import {
  ActivityIndicator,
  Dimensions,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React from 'react';
import colors from '@/utils/colors';

const Loader = ({loading = false}) => {
  return (
    <>
      {loading ? (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            position: 'absolute',
            top: 0,
            left: 0,
            width: Dimensions.get('window').width,
            height: Dimensions.get('window').height,
            backgroundColor: 'rgba(0,0,0,0.3)',
            zIndex: 999,
          }}>
          <ActivityIndicator size="large" color={colors.appColor} />
        </View>
      ) : null}
    </>
  );
};

export default Loader;

const styles = StyleSheet.create({});
