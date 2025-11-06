import { importTypes } from '@rancher/auto-import';
import { IPlugin } from '@shell/core/types';

// This is the main entry point for the plugin.
export default function(plugin: IPlugin) {
  // This function automatically scans the /edit, /detail, and /list
  // directories and registers any components it finds. This is what
  // links your custom resources to your custom form components.
  importTypes(plugin);

  // This loads the extension's metadata from the package.json file,
  // including the name and description.
  plugin.metadata = require('./package.json');

  // This loads the product definition, which adds the extension
  // to the main navigation sidebar.
  plugin.addProduct(require('./product'));
}

