<template>
    <div class="w-full _flex">
        <DataTable v-model:filters="filters" :value="groups" editMode="cell" paginator showGridlines :rows="10" dataKey="id" @cell-edit-complete="onCellEditComplete"
            filterDisplay="row" scrollable scrollHeight="flex" :loading="loading" :globalFilterFields="['userName', 'fullName', 'position', 'roleName', 'email']">
        <template #header>
            <div class="flex justify-end gap-2">
                <Button type="button" icon="pi pi-plus" label="New Group" variant="outlined" />
                <IconField>
                    <InputIcon>
                        <i class="pi pi-search" />
                    </InputIcon>
                    <InputText v-model="filters['global'].value" placeholder="Keyword Search" />
                </IconField>
            </div>
        </template>
        <template #empty> No users found. </template>
     
        <Column field="name" header="Name" style="min-width: 12rem">
            <template #body="{ data }">
                {{ data.name }}
            </template>
            <template #editor="{ data }">
               
                    <InputText v-model="data.name" autofocus fluid />
           
            </template>
            <template #filter="{ filterModel }">
                <InputText v-model="filterModel.value" type="text" placeholder="Search by user name" />
            </template>
        </Column>
        <Column header="Description" field="description" style="min-width: 12rem">
            <template #body="{ data }">
                {{ data.description }}
            </template>
            <template #editor="{ data }">
                    <InputText v-model="data.description" autofocus fluid />
            </template>
            <template #filter="{ filterModel }">
                <InputText v-model="filterModel.value" type="text" placeholder="Search by full name" />
            </template>
        </Column>
        <Column header="Member of" field="contractorName" style="min-width: 12rem">
            <template #body="{ data }">
                {{ data.contractorName }}
            </template>
            <template #editor="{ data, field }">
                <template>
                    <InputText v-model="data[field]" autofocus fluid />
                </template>
            </template>
            <template #filter="{ filterModel }">
                <InputText v-model="filterModel.value" type="text" placeholder="Search by " />
            </template>
        </Column>
        <Column header="Is Internal" field="isInternal" style="width: 4rem">
            <template #body="{ data }">
               <Checkbox v-model="data.isInternal" :value="true" :binary="data.isInternal" readonly="true"></Checkbox>
            </template>
            <template #editor="{ data }">
               <Checkbox v-model="data.isInternal" :value="true" :binary="data.isInternal"></Checkbox>
            </template>
        </Column>
        <template #footer> <div class="w-full text-end">In total there are {{ groups.length }} rows. </div></template>
    </DataTable>
        </div>
    </template>
    <script setup>
    import { useGroup } from '~/stores/group'
    import { FilterMatchMode } from '@primevue/core/api';
    import { useOrganizationCodes } from '~/stores/organizationCodes';
    const groupStore = useGroup()
    const groups = ref([])
    const loading = ref(false)
    const organizationCodes = ref([])
    // Initialize filters
    const filters = ref({
      global: { value: null, matchMode: FilterMatchMode.CONTAINS },
      name: { value: null, matchMode: FilterMatchMode.CONTAINS },
      description: { value: null, matchMode: FilterMatchMode.CONTAINS },
      contractorName: { value: null, matchMode: FilterMatchMode.CONTAINS },
    })
    // Clear all filters
    const clearFilter = () => {
      filters.value = {
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        name: { value: null, matchMode: FilterMatchMode.CONTAINS },
        description: { value: null, matchMode: FilterMatchMode.CONTAINS },
        contractorName: { value: null, matchMode: FilterMatchMode.CONTAINS },
      }
    }
    // Load users data
    const loadGroups = async () => {
      try {
        loading.value = true
        groups.value = await groupStore.getGroups();
      
      } catch (error) {
        console.error('Error loading users:', error)
      } finally {
        loading.value = false
      }
    }
    const loadOrganizationCodes = async () => {
      const organizationCodeStore = useOrganizationCodes();
      organizationCodeStore.value = await organizationCodeStore.loadOrganizationCodes();
    }
    onMounted(() => {
      loadGroups();
      loadOrganizationCodes();
    })
    const onCellEditComplete = (e) => {
        let {data, newValue, field,newData } = e;
      
        // Update the group in the store or backend
        
        groupStore.Update(newData);
      
    };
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
    