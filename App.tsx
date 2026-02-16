import { StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Navigation from './src/routes/Navigation';
import style from './src/styles/style';
import { COLORS } from './src/styles/colors';

function App() {
  return (
    <SafeAreaView style={[style.flex1, style.backgroundBlack]}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.BLACK}
      />
      <Navigation />
    </SafeAreaView>
  );
}

export default App;
