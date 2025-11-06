<template>
  <ResourceTable :schema="schema" :rows="rows" :headers="headers" />
</template>

<script>
import ResourceTable from '@shell/components/ResourceTable';
import { STATE, NAME as NAME_COL, NAMESPACE as NAMESPACE_COL } from '@shell/config/table-headers';

export default {
  components: { ResourceTable },
  props: {
    schema: { type: Object, required: true },
    rows: { type: Array, required: true }
  },
  computed: {
    headers() {
      return [
        STATE,
        NAME_COL,
        NAMESPACE_COL,
        {
          name: 'sourceVm',
          label: 'Source VM',
          value: 'spec.virtualMachineName',
          sort: 'spec.virtualMachineName'
        },
        {
          name: 'sourceCluster',
          label: 'Source Cluster',
          value: 'spec.sourceCluster.name',
          sort: 'spec.sourceCluster.name'
        },
        {
          name: 'status',
          label: 'Import Status',
          value: 'status.status',
          sort: 'status.status'
        }
      ];
    }
  }
};
</script>
