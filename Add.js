import React, {useState} from 'react';
import {StyleSheet, View, Text, Button, TextInput, Alert} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {datasource} from "./Data";

const Add = ({navigation}) => {
    const [task, setTask] = useState('');
    const [status, setStatus] = useState('Not Completed');

    return (
        <View style={styles.container}>
            <View style={styles.inputRow}>
                <Text style={styles.label}>Task:</Text>
                <TextInput style={styles.input}
                           placeholder="e.g. Buy Groceries"
                           onChangeText={(text) => setTask(text)}/>
            </View>

            <View style={styles.inputRow}>
                <Text style={styles.label}>Status:</Text>
                <View style={styles.pickerBox}>
                    <Picker selectedValue={status} onValueChange={(value) => setStatus(value)}>
                        <Picker.Item label="Not Completed" value="Not Completed"/>
                        <Picker.Item label="Completed" value="Completed"/>
                    </Picker>
                </View>
            </View>

            <Button title="Submit" onPress={() => {
                if (task.trim() === '') {
                    Alert.alert('Missing info', 'Please enter a task.');
                    return;
                }
                let item = {task: task.trim()};
                let indexnum = 0;
                if (status === 'Completed') {
                    indexnum = 1;
                }
                datasource[indexnum].data.push(item);
                navigation.navigate('Home');
            }}/>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 15,
        backgroundColor: '#fff',
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    label: {
        width: 80,
        fontSize: 16,
        fontWeight: 'bold',
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderRadius: 10,
        padding: 8,
        fontSize: 16,
    },
    pickerBox: {
        flex: 1,
        borderWidth: 1,
        borderRadius: 10,
    },
});

export default Add;