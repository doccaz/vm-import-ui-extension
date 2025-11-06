<template>
  <CruResource
    :done-route="doneRoute"
    :resource="value"
    :mode="mode"
    :errors="errors"
    @finish="save"
    @cancel="done"
  >
    <div class="row mb-20">
      <div class="col span-6">
        <LabeledSelect
            v-model="value.spec.sourceCluster.name"
            :mode="mode"
            label="Source VMware Cluster"
            :options="vmwareSourceOptions"
            required
        />
      </div>
      <div class="col span-6">
        <LabeledInput
          v-model="value.spec.virtualMachineName"
          :mode="mode"
          label="VM Name in vCenter"
          placeholder="The exact name of the VM to import"
          required
        />
      </div>
    </div>

    <div class="spacer"></div>

    <h3>Network Mapping</h3>
    <p class="text-muted">Map source vSphere networks to destination Harvester networks.</p>
    <div v-for="(mapping, i) in value.spec.networkMapping" :key="i" class="row mb-10">
        <div class="col span-5">
            <LabeledInput v-model="mapping.sourceNetwork" :mode="mode" label="Source Network" />
        </div>
        <div class="col span-5">
            <LabeledSelect v-model="mapping.destinationNetwork" :mode="mode" label="Destination Network" :options="harvesterNetworkOptions" />
        </div>
        <div class="col span-2">
            <button type="button" class="btn btn-sm role-link" @click="removeMapping(i)">Remove</button>
        </div>
    </div>
    <button type="button" class="btn btn-sm role-link" @click="addMapping">Add Network Map</button>

  </CruResource>
</template>

<script>
// Corrected: Changed import paths to a more likely location.
import { LabeledInput } from '@components/Form/LabeledInput';
import LabeledSelect from '@shell/components/form/LabeledSelect';
import CruResource from '@shell/components/CruResource';
import { allHash } from '@shell/utils/promise';
import { HARVESTER_NETWORK, VMWARE_SOURCE } from '../types';

export default {
  components: {
    CruResource,
    LabeledInput,
    LabeledSelect
  },
  props:      {
    value: { type: Object, required: true },
    mode:  { type: String, required: true },
    errors: { type: Array, default: () => [] }
  },

  async fetch() {
    const hash = await allHash({
        vmwareSources:     this.$store.dispatch('cluster/findAll', { type: VMWARE_SOURCE }),
        harvesterNetworks: this.$store.dispatch('cluster/findAll', { type: HARVESTER_NETWORK })
    });

    this.vmwareSources = hash.vmwareSources;
    this.harvesterNetworks = hash.harvesterNetworks;
  },

  data() {
    if (!this.value.spec) {
      this.$set(this.value, 'spec', {
        sourceCluster: {
          kind:       'VmwareSource',
          apiVersion: 'migration.harvesterhci.io/v1beta1'
        },
        networkMapping: [],
      });
    }

    return { vmwareSources: [], harvesterNetworks: [] };
  },

  computed: {
    doneRoute() {
      return 'vm-import-c-cluster-product-resource';
    },
    vmwareSourceOptions() {
      return this.vmwareSources
        .filter(s => s.metadata.namespace === this.value.metadata.namespace)
        .map(s => s.metadata.name);
    },
    harvesterNetworkOptions() {
        return this.harvesterNetworks.map(n => ({
            label: `${ n.metadata.namespace }/${ n.metadata.name }`,
            value: `${ n.metadata.namespace }/${ n.metadata.name }`
        }));
    }
  },

  methods: {
    save(buttonCb) {
      this.value.save()
        .then(() => {
          buttonCb(true);
          this.done();
        })
        .catch(err => {
          this.errors.push(err);
          buttonCb(false);
        });
    },
    done() {
      this.$router.push({
        name:   this.doneRoute,
        params: { resource: this.value.type }
      });
    },
    addMapping() {
        this.value.spec.networkMapping.push({ sourceNetwork: '', destinationNetwork: '' });
    },
    removeMapping(index) {
        this.value.spec.networkMapping.splice(index, 1);
    }
  }
};
</script>
