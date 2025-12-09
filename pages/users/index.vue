<template>
<div class="w-full _flex">
    <DataTable v-model:filters="filters" :value="users" paginator showGridlines :rows="10" dataKey="id" 
        filterDisplay="row"  scrollable scrollHeight="flex" :loading="loading" :globalFilterFields="['userName', 'fullName', 'position', 'roleName', 'email']">
    <template #header>
        <div class="flex justify-end gap-2">
            <Button type="button" icon="pi pi-plus" label="New User" variant="outlined" />
            <IconField>
                <InputIcon>
                    <i class="pi pi-search" />
                </InputIcon>
                <InputText v-model="filters['global'].value" placeholder="Keyword Search" />
            </IconField>
        </div>
    </template>
    <template #empty> No users found. </template>
    <Column field="username" header="User Name" style="min-width: 12rem">
        <template #body="{ data }">
            {{ data.username }}
        </template>
        <template #filter="{ filterModel }">
            <InputText v-model="filterModel.value" type="text" placeholder="Search by user name" />
        </template>
    </Column>
    <Column header="Full Name" field="fullName" style="min-width: 12rem">
        <template #body="{ data }">
            {{ data.fullName }}
        </template>
        <template #filter="{ filterModel }">
            <InputText v-model="filterModel.value" type="text" placeholder="Search by full name" />
        </template>
    </Column>
    <Column header="Position" field="position" style="min-width: 12rem">
        <template #body="{ data }">
            {{ data.position }}
        </template>
        <template #filter="{ filterModel }">
            <InputText v-model="filterModel.value" type="text" placeholder="Search by position" />
        </template>
    </Column>
    <Column header="Role" field="roleName" style="min-width: 10rem">
        <template #body="{ data }">
            {{ data.roleName }}
        </template>
        <template #filter="{ filterModel }">
            <InputText v-model="filterModel.value" type="text" placeholder="Search by role" />
        </template>
    </Column>
    <Column header="Email" field="email" style="min-width: 10rem">
        <template #body="{ data }">
            {{ data.email }}
        </template>
        <template #filter="{ filterModel }">
            <InputText v-model="filterModel.value" type="text" placeholder="Search by email" />
        </template>
    </Column>
    <Column header="DC" field="isDC" style="width: 4rem">
        <template #body="{ data }">
           <Checkbox v-model="data.isDC" :value="true" :binary="data.isDC" readonly="true"></Checkbox>
        </template>
    </Column>
    <Column header="Manager" field="isDeptManager" style="width: 4rem">
        <template #body="{ data }">
           <Checkbox v-model="data.isDeptManager" :value="true" :binary="data.isDeptManager" readonly="true"></Checkbox>
        </template>
    </Column>
    <Column header="Leader" field="isLeader" style="width: 4rem">
        <template #body="{ data }">
           <Checkbox v-model="data.isLeader" :value="true" :binary="data.isLeader" readonly="true"></Checkbox>
        </template>
    </Column>
    <Column header="Engineer" field="isEngineer" style="width: 4rem">
        <template #body="{ data }">
           <Checkbox v-model="data.isEngineer" :value="true" :binary="data.isEngineer" readonly="true"></Checkbox>
        </template>
    </Column>
</DataTable>
    </div>
</template>

<script setup>
import { useUser } from '~/stores/user'
import { FilterMatchMode } from '@primevue/core/api';

const userStore = useUser()
const users = ref([])
const loading = ref(false)

// Initialize filters
const filters = ref({
  global: { value: null, matchMode: FilterMatchMode.CONTAINS },
  username: { value: null, matchMode: FilterMatchMode.CONTAINS },
  fullName: { value: null, matchMode: FilterMatchMode.CONTAINS },
  position: { value: null, matchMode: FilterMatchMode.CONTAINS },
  roleName: { value: null, matchMode: FilterMatchMode.CONTAINS },
  email: { value: null, matchMode: FilterMatchMode.CONTAINS }
})

// Clear all filters
const clearFilter = () => {
  filters.value = {
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    username: { value: null, matchMode: FilterMatchMode.CONTAINS },
    fullName: { value: null, matchMode: FilterMatchMode.CONTAINS },
    position: { value: null, matchMode: FilterMatchMode.CONTAINS },
    roleName: { value: null, matchMode: FilterMatchMode.CONTAINS },
    email: { value: null, matchMode: FilterMatchMode.CONTAINS }
  }
}

// Load users data
const loadUsers = async () => {
  try {
    loading.value = true
    users.value = await userStore.getUsers();
    
  } catch (error) {
    console.error('Error loading users:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadUsers()
})
</script>

<style scoped>
.table-container {
  display: flex;
  flex-direction: column;
  height: 100%; /* or 100% if parent has fixed height */
}

.p-datatable {
  flex: 1;
}
</style>
