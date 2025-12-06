import { useCameraPermissions, CameraView } from 'expo-camera';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

type BarCodeScanResult = {
  type: string
  data: string
}

export default function App() {
  const [permission, setPermission] = useCameraPermissions() 
  const [scanned, setScanned] = useState<boolean>(false)
  const [scannedData, setScannedData] = useState<string>('')

  useEffect(() => {
    setPermission()
  }, [])
  

  const handleBarCodeScanned = (result: BarCodeScanResult) => { // hoitaa koodin skannauksen
    setScanned(true)
    setScannedData(result.data)
    console.log(`Bar code with type ${result.type} has been scanned`) // kertoo minkä tyyppinen koodi on skannattu
  }

  if (!permission) {
    return <Text>Requesting camera permission...</Text>
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text>Camera access is required to scan</Text>
        <Button title="Grant Permission" onPress={setPermission} />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <CameraView
        facing="back"
        style={styles.camera}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned} // estää useamman skannauksen peräkkäin
        barcodeScannerSettings={{
          barcodeTypes: ['aztec', 'ean13', 'ean8', 'qr', 'pdf417', 'upc_e', 'datamatrix', 'code39', 'code93', 'itf14', 'codabar', 'code128', 'upc_a'],
        }}
      />
      {scanned && ( // näytetään skannattu data ja nappi mistä voi skannata uudeelleen
        <View style={styles.scanAgainContainer}>
          <Text style={styles.scanned}>
            Scanned data: {scannedData}
            </Text>

          <Button
            title="Tap to scan again"
            onPress={() => {
              setScanned(false)
              setScannedData('')
            }}
          />
        </View>
      )}
      
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  camera: {
    flex: 1,
  },

  scanAgainContainer: {
    position: 'absolute',
    bottom: 80,
    left: 0,
    right: 0,
    alignItems: 'center',
    
  },

  scanned: {
    fontSize: 18,
    marginBottom: 30,
    backgroundColor: '#333',
    color: 'white',
    padding: 8
  }

  
});

