import React, { useEffect, useState } from "react";
import {
    View, Text, StyleSheet, TextInput, TouchableOpacity, Image,
    ScrollView, Modal, Pressable, KeyboardAvoidingView, Platform
} from "react-native";
import { theme } from "../theme";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import TaskCard from "../components/TaskCard";
import { Dropdown } from "react-native-element-dropdown";

const PRIORITY_OPTIONS = [
    { label: 'High', value: 'high', color: theme.colors.primary },
    { label: 'Medium', value: 'medium', color: theme.colors.yellow },
    { label: 'Low', value: 'low', color: theme.colors.darkGreen },
];

const CATEGORY_DATA = [
    { label: 'Finance', value: 'Finance' },
    { label: 'Design', value: 'Design' },
    { label: 'Meeting', value: 'Meeting' },
    { label: 'Dev', value: 'Dev' },
];

export const TaskList = ({route}: any) => {
    const { priority } = route.params;

    console.log(priority);
    const [tasks, setTasks] = useState([]);
    const [pendingOpen, setPendingOpen] = useState(true);
    const [completedOpen, setCompletedOpen] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);

    const [taskForm, setTaskForm] = useState({
        task: "",
        category: "",
        priority: "low",
        description: "",
    });

    const pendingTasks = tasks.filter((item: any) => !item.isCompleted);
    const completedTasks = tasks.filter((item: any) => item.isCompleted);
    const isEmpty = tasks.length === 0;

    useEffect(() => {
        const filteredTasks = tasks.filter((item: any) => item.priority === priority);
        setTasks(filteredTasks);
    }, [priority]);

    const getActiveColor = () => {
        const option = PRIORITY_OPTIONS.find(o => o.value === taskForm.priority);
        return option ? option.color : theme.colors.primary;
    };

    const handleAddTask = () => {
        if (!taskForm.task.trim()) return;

        const newTask = {
            id: Date.now().toString(),
            task: taskForm.task,
            category: taskForm.category || "General",
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isCompleted: false,
            priority: taskForm.priority,
            description: taskForm.description
        };

        setTasks([newTask, ...tasks] as any);
        setModalVisible(false);
        setTaskForm({ task: "", category: "", priority: "low", description: "" });
    };

    const SectionHeader = ({ title, count, isOpen, onToggle, color }: any) => (
        <TouchableOpacity style={styles.sectionHeader} onPress={onToggle} activeOpacity={0.7}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={[styles.indicator, { backgroundColor: color }]} />
                <Text style={[styles.sectionTitle, { color: theme.colors.black }]}>{title}</Text>
                <View style={[styles.countBadge, { backgroundColor: color + '15' }]}>
                    <Text style={[styles.countText, { color }]}>{count}</Text>
                </View>
            </View>
            <Ionicons name={isOpen ? "chevron-up" : "chevron-down"} size={20} color="#94A3B8" />
        </TouchableOpacity>
    );

    const ActionButtons = () => (
        <View style={styles.bottomActions}>
            <TouchableOpacity style={styles.btnManual} onPress={() => setModalVisible(true)}>
                <Ionicons name="add" size={20} color={theme.colors.black} />
                <Text style={styles.btnTextManual}>Task</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnAI}>
                <MaterialCommunityIcons name="auto-fix" size={18} color="white" />
                <Text style={styles.btnTextAI}>Magic Add</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.greeting}>My Tasks</Text>
                <Text style={styles.subGreeting}>
                    {isEmpty ? "Start by adding a new task" : `You have ${pendingTasks.length} tasks for today`}
                </Text>
            </View>

            {isEmpty ? (
                <View style={styles.emptyContainer}>
                    <Image 
                        source={require('../../assets/no-todo.png')} 
                        style={styles.emptyTodoImage} 
                        resizeMode="contain" 
                    />
                    <Text style={styles.emptyText}>No tasks yet</Text>
                    <ActionButtons />
                </View>
            ) : (
                <>
                    <View style={styles.searchRow}>
                        <View style={styles.searchBarContainer}>
                            <Ionicons name="search" size={18} color="#94A3B8" style={{ marginRight: 8 }} />
                            <TextInput placeholder="Search tasks..." style={styles.searchInput} placeholderTextColor="#94A3B8" />
                        </View>
                        <TouchableOpacity style={styles.filterButton}>
                            <MaterialCommunityIcons name="tune-vertical" size={20} color={theme.colors.primary} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
                        <SectionHeader
                            title="Pending" count={pendingTasks.length} isOpen={pendingOpen}
                            onToggle={() => setPendingOpen(!pendingOpen)} color={theme.colors.primary}
                        />
                        {pendingOpen && pendingTasks.map((item: any) => <TaskCard key={item.id} {...item} />)}

                        <View style={styles.separator} />

                        <SectionHeader
                            title="Completed" count={completedTasks.length} isOpen={completedOpen}
                            onToggle={() => setCompletedOpen(!completedOpen)} color="#64748B"
                        />
                        {completedOpen && completedTasks.map((item: any) => <TaskCard key={item.id} {...item} />)}
                    </ScrollView>
                    <ActionButtons />
                </>
            )}

            {/* Modal */}
            <Modal animationType="slide" transparent visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
                <Pressable style={styles.modalOverlay} onPress={() => setModalVisible(false)} />
                <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.modalContent}>
                    <View style={styles.sheetHandle} />
                    <Text style={styles.modalTitle}>New Task</Text>

                    <View style={styles.priorityRow}>
                        {PRIORITY_OPTIONS.map((item) => (
                            <TouchableOpacity
                                key={item.value}
                                onPress={() => setTaskForm({ ...taskForm, priority: item.value })}
                                style={[
                                    styles.priorityButton, 
                                    { borderColor: item.color }, 
                                    taskForm.priority === item.value && { backgroundColor: item.color }
                                ]}
                            >
                                <Text style={[
                                    styles.priorityText, 
                                    { color: item.color }, 
                                    taskForm.priority === item.value && { color: 'white' }
                                ]}>
                                    {item.label}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <TextInput
                        style={[styles.modalInput, { borderColor: getActiveColor() }]}
                        placeholder="Task Title"
                        value={taskForm.task}
                        onChangeText={(txt) => setTaskForm({ ...taskForm, task: txt })}
                    />

                    <TextInput
                        style={[styles.modalInput, { height: 100, textAlignVertical: 'top', borderColor: getActiveColor() }]}
                        placeholder="Description"
                        multiline
                        value={taskForm.description}
                        onChangeText={(txt) => setTaskForm({ ...taskForm, description: txt })}
                    />

                    <Dropdown
                        data={CATEGORY_DATA}
                        labelField="label"
                        valueField="value"
                        placeholder="Select Category"
                        style={[styles.modalInput, { borderColor: getActiveColor() }]}
                        value={taskForm.category}
                        onChange={item => setTaskForm({ ...taskForm, category: item.value })}
                    />

                    <TouchableOpacity
                        style={[styles.createButton, { backgroundColor: getActiveColor() }]}
                        onPress={handleAddTask}
                    >
                        <Text style={styles.createButtonText}>Create Task</Text>
                    </TouchableOpacity>
                </KeyboardAvoidingView>
            </Modal>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.background, paddingHorizontal: 20 },
    header: { marginTop: 15, marginBottom: 20 },
    greeting: { fontSize: 28, fontWeight: '800', color: theme.colors.primary },
    subGreeting: { fontSize: 14, color: '#64748B', marginTop: 4 },
    
    // Empty State Styles
    emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingBottom: 100 },
    emptyTodoImage: { width: 300, height: 300 },
    emptyText: { fontSize: 18, fontWeight: '600', color: '#94A3B8', marginTop: -20 },

    searchRow: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 10 },
    searchBarContainer: {
        flexDirection: 'row', alignItems: 'center', backgroundColor: 'white',
        borderRadius: 16, paddingHorizontal: 15, flex: 1, height: 50, elevation: 2,
    },
    searchInput: { flex: 1, fontSize: 15 },
    filterButton: {
        backgroundColor: 'white', borderRadius: 16, width: 50, height: 50,
        justifyContent: "center", alignItems: "center", borderWidth: 1, borderColor: '#F1F5F9',
    },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 15 },
    indicator: { width: 4, height: 18, borderRadius: 2, marginRight: 10 },
    sectionTitle: { fontSize: 17, fontWeight: '700' },
    countBadge: { marginLeft: 10, paddingHorizontal: 10, paddingVertical: 2, borderRadius: 20 },
    countText: { fontSize: 12, fontWeight: '800' },
    separator: { height: 1, backgroundColor: '#F1F5F9', marginVertical: 10 },
    
    bottomActions: {
        position: 'absolute', bottom: 30, left: 0, right: 0,
        flexDirection: 'row', justifyContent: 'space-between',
    },
    btnManual: {
        flexDirection: 'row', backgroundColor: 'white', paddingVertical: 15,
        paddingHorizontal: 20, borderRadius: 20, flex: 0.4, justifyContent: 'center', alignItems: 'center', elevation: 5,
    },
    btnAI: {
        flexDirection: 'row', backgroundColor: theme.colors.primary, paddingVertical: 15,
        paddingHorizontal: 20, borderRadius: 20, flex: 0.55, justifyContent: 'center', alignItems: 'center', elevation: 8,
    },
    btnTextManual: { fontWeight: '700', marginLeft: 6 },
    btnTextAI: { fontWeight: '700', color: 'white', marginLeft: 8 },

    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' },
    modalContent: {
        backgroundColor: 'white', borderTopLeftRadius: 30, borderTopRightRadius: 30,
        padding: 25, position: 'absolute', bottom: 0, width: '100%', height: '75%'
    },
    sheetHandle: { width: 40, height: 5, backgroundColor: '#E2E8F0', borderRadius: 10, alignSelf: 'center', marginBottom: 20 },
    modalTitle: { fontSize: 22, fontWeight: '800', color: '#1E293B', marginBottom: 20 },
    modalInput: {
        backgroundColor: '#F8FAFC', padding: 15, borderRadius: 15,
        fontSize: 16, color: '#1E293B', marginBottom: 15, borderWidth: 1
    },
    priorityRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
    priorityButton: { width: '31%', borderWidth: 1, padding: 12, borderRadius: 14, alignItems: 'center' },
    priorityText: { fontWeight: '700', fontSize: 14 },
    createButton: {
        paddingVertical: 16, borderRadius: 15, alignItems: 'center',
        marginTop: 'auto', marginBottom: 10
    },
    createButtonText: { color: 'white', fontWeight: '700', fontSize: 16 },
});