import React, {useState} from 'react';
import {StyleSheet, View, Text, Button, TextInput, Alert} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {datasource} from "./Data";

const Edit = ({navigation, route}) => {
    const [task, setTask] = useState(route.params.task);
    const [status, setStatus] = useState(route.params.status);

    // Which section the task is in right now (before any changes)
    let oldIndex = 0;
    if (route.params.status === 'Completed') {
        oldIndex = 1;
    }

    return (
        <View style={styles.container}>
            <View style={styles.inputRow}>
                <Text style={styles.label}>Task:</Text>
                <TextInput style={styles.input}
                           value={task}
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

            <View style={styles.buttonRow}>
                <View style={styles.button}>
                    <Button title="Save" onPress={() => {
                        if (task.trim() === '') {
                            Alert.alert('Missing info', 'Please enter a task.');
                            return;
                        }
                        let item = {task: task.trim()};
                        let newIndex = 0;
                        if (status === 'Completed') {
                            newIndex = 1;
                        }
                        if (newIndex === oldIndex) {
                            // Same status: replace it in the same spot
                            datasource[oldIndex].data[route.params.index] = item;
                        } else {
                            // Status changed: remove from old section, add to new section
                            datasource[oldIndex].data.splice(route.params.index, 1);
                            datasource[newIndex].data.push(item);
                        }
                        navigation.navigate('Home');
                    }}/>
                </View>
                <View style={styles.button}>
                    <Button title="Delete" color="red" onPress={() => {
                        Alert.alert('Confirm Delete', 'Are you sure you want to delete ' + route.params.task + '?', [
                            {
                                text: 'Yes', onPress: () => {
                                    datasource[oldIndex].data.splice(route.params.index, 1);
                                    navigation.navigate('Home');
                                }
                            },
                            {text: 'No'}
                        ]);
                    }}/>
                </View>
            </View>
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
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    button: {
        flex: 1,
        marginHorizontal: 5,
    },
});

export default Edit;