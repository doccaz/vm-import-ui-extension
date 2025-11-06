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
        <LabeledInput
          v-model="value.spec.endpoint"
          :mode="mode"
          label="vCenter Endpoint URL"
          placeholder="e.g., https://vcenter.example.com/sdk"
          required
        />
      </div>
      <div class="col span-6">
        <LabeledInput
          v-model="value.spec.dc"
          :mode="mode"
          label="Datacenter Name"
          placeholder="e.g., DC1"
          required
        />
      </div>
    </div>
    <div class="row">
        <div class="col span-6">
            <LabeledSelect
                v-model="value.spec.credentials.name"
                :mode="mode"
                label="Credentials Secret"
                :options="secretOptions"
                :searchable="true"
                required
            />
            <p class="text-muted mt-5">
                Select a secret of type 'kubernetes.io/basic-auth' containing the vCenter username and password.
            </p>
        </div>
    </div>
  </CruResource>
</template>

<script>
import { LabeledInput } from '@components/Form/LabeledInput';
import LabeledSelect from '@shell/components/form/LabeledSelect';
import CruResource from '@shell/components/CruResource';
import { SECRET } from '@shell/config/types';
import { allHash } from '@shell/utils/promise';

export default {
  components: { CruResource, LabeledInput, LabeledSelect },
  props: {
      value: { type: Object, required: true },
      mode: { type: String, required: true },
      errors: { type: Array, default: () => [] }
  },

  async fetch() {
    const hash = await allHash({
        secrets: this.$store.dispatch('cluster/findAll', { type: SECRET })
    });
    this.secrets = hash.secrets;
  },

  data() {
    // We only need to declare the secrets array here.
    // The initialization logic is moved to the created() hook.
    return { secrets: [] };
  },

  created() {
    // Corrected: The created() hook runs before the component is rendered.
    // This is the most reliable place to ensure the nested object structure
    // exists before the template tries to access it.
    if ( !this.value.spec ) {
      this.$set(this.value, 'spec', {
        credentials: { name: null }
      });
    } else if ( !this.value.spec.credentials ) {
      this.$set(this.value.spec, 'credentials', { name: null });
    }
  },

  computed: {
    doneRoute() {
        return 'vm-import-c-cluster-product-resource';
    },
    secretOptions() {
        return this.secrets
            .filter(s => s.metadata.namespace === this.value.metadata.namespace && s.type === 'kubernetes.io/basic-auth')
            .map(s => ({
                label: s.metadata.name,
                value: s.metadata.name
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
        name: this.doneRoute,
        params: { resource: this.value.type }
      });
    }
  }
};
</script>
