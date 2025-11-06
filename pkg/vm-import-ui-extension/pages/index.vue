<template>
  <main>
    <header class="row">
      <div class="col span-12">
        <h1>
          <t k="vmImport.overview.title" />
        </h1>
        <p>
          <t k="vmImport.overview.description" />
        </p>
      </div>
    </header>
    <div class="card-container">
       <div class="card-wrap">
          <div class="card" @click="goToSources">
              <div class="card-title">
                  <h2>VMware Sources</h2>
              </div>
              <div class="card-body">
                  <p>Configure connections to your vCenter servers to enable VM imports.</p>
              </div>
          </div>
       </div>
       <div class="card-wrap">
          <div class="card" @click="goToImports">
              <div class="card-title">
                  <h2>VM Import Jobs</h2>
              </div>
              <div class="card-body">
                  <p>Create and monitor jobs to import virtual machines into Harvester.</p>
              </div>
          </div>
       </div>
    </div>
  </main>
</template>

<script>
export default {
  name: 'VmImportOverview',
  methods: {
    goToSources() {
      this.$router.push({
        name: 'vm-import-c-cluster-product-resource',
        params: { resource: 'migration.harvesterhci.io.vmwaresource' }
      });
    },
    goToImports() {
      this.$router.push({
        name: 'vm-import-c-cluster-product-resource',
        params: { resource: 'migration.harvesterhci.io.virtualmachineimport' }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.card-container {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 20px;
}
.card-wrap {
  flex: 1 1 300px;
}
.card {
  border: 1px solid var(--border);
  border-radius: var(--border-radius);
  padding: 20px;
  height: 100%;
  cursor: pointer;
  transition: all 0.2s ease-in-out;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 20px rgba(0,0,0,0.1);
  }
}
.card-title h2 {
  margin-top: 0;
  color: var(--primary);
}
</style>
