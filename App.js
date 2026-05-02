import 'react-native-gesture-handler';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from './src/navigation/AppNavigator';
import { BudgetProvider } from './src/context/BudgetContext';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <BudgetProvider>
        <AppNavigator />
      </BudgetProvider>
    </GestureHandlerRootView>
  );
}
