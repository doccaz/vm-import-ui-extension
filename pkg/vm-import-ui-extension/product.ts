import { IPlugin } from '@shell/core/types';

export function init($plugin: IPlugin, store: any) {
  const {
    product,
    virtualType,
    basicType
  } = $plugin.DSL(store, $plugin.metadata.name);

  // Define the top-level product for the extension
  product({
    icon: 'icon-import',
    // Corrected: Changed 'cluster' to 'management' to make the extension
    // appear in the main, top-level navigation sidebar.
    inStore: 'management',
    weight: 100,
    to: {
      name: 'vm-import-c-cluster-product',
      params: {
        product: 'vm-import-ui-extension',
        cluster: 'local'
      }
    }
  });

  // Define the landing page (overview) for the product
  virtualType({
    label: 'Overview',
    name: 'vm-import-overview',
    route: {
      name: 'vm-import-c-cluster-product',
      params: {
        product: 'vm-import-ui-extension'
      }
    }
  });

  // Register the raw resource types so the UI knows about them.
  basicType([
    'migration.harvesterhci.io.vmwaresource',
    'migration.harvesterhci.io.virtualmachineimport'
  ]);

  // Use virtualType to add links to the resource list pages.
  virtualType({
    label: 'VMware Sources',
    name: 'vmware-sources-list',
    route: {
      name: 'vm-import-c-cluster-product-resource',
      params: {
        product: 'vm-import-ui-extension',
        resource: 'migration.harvesterhci.io.vmwaresource'
      }
    }
  });

  virtualType({
    label: 'VM Import Jobs',
    name: 'vm-import-jobs-list',
    route: {
      name: 'vm-import-c-cluster-product-resource',
      params: {
        product: 'vm-import-ui-extension',
        resource: 'migration.harvesterhci.io.virtualmachineimport'
      }
    }
  });
}

