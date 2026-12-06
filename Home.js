import React from 'react';
import {StatusBar, Button, SectionList, StyleSheet, Text, TouchableOpacity, View, Alert} from 'react-native';
import {datasource} from "./Data";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        marginTop: 30,
        marginBottom: 20,
    },
    opacityStyle: {
        borderWidth: 1,
        borderColor: '#8787C7',
        backgroundColor: '#E6E6FA',
        alignItems: 'center',
        margin: 10,
        borderRadius: 50
    },
    textStyle: {
        flex: 1,
        fontSize: 20,
        margin: 10,
        textAlign: 'center',
    },
    headerText: {
        fontSize: 25,
        margin: 5,
        textAlign: 'center',
        fontWeight: 'bold',
        borderWidth: 1,
        borderRadius: 10
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginHorizontal: 5,
        marginBottom: 10,
    },
    button: {
        flex: 1,
        marginHorizontal: 5,
    },
});


const Home = ({navigation}) => {

    const renderItem = ({item, index, section}) => {
        return (
            <TouchableOpacity style={styles.opacityStyle}
                              onPress={() => {
                                  navigation.navigate('Edit', {index: index, status: section.title, task: item.task});
                              }}>
                <Text style={styles.textStyle}>{item.task}</Text>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar/>
            <View style={styles.buttonRow}>
                <View style={styles.button}>
                    <Button title='Add Task' onPress={() => {navigation.navigate('Add')}}/>
                </View>
                <View style={styles.button}>
                    <Button title='Overall Status' onPress={() => {
                        let incomplete = datasource[0].data.length;
                        let completed = datasource[1].data.length;
                        let total = incomplete + completed;
                        if (total === 0) {
                            Alert.alert('Overall Status', 'You have no tasks yet.');
                            return;
                        }
                        let percent = ((completed / total) * 100).toFixed(1);
                        Alert.alert('Overall Status',
                            'Completed Tasks: ' + completed +
                            '\nIncomplete Tasks: ' + incomplete +
                            '\n' + percent + '% of tasks complete');
                    }}/>
                </View>
            </View>
            <SectionList sections={datasource} renderItem={renderItem}
                         renderSectionHeader={({section: {title, bgcolor, borderColor}}) => (
                             <Text style={[styles.headerText, {backgroundColor: bgcolor, borderColor: borderColor}]}>
                                 {title}
                             </Text>
                         )}/>
        </View>
    );
};

export default Home;