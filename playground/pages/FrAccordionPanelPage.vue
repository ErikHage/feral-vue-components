<template>
  <h2 class="text-headline-small mb-4">FrAccordionPanel</h2>
  <p class="text-medium-emphasis mb-6">
    One panel of an <code>FrAccordion</code>. Its props are <code>title</code>, <code>text</code>,
    <code>value</code>, <code>disabled</code> and <code>id</code> (its title row gets
    <code>&lt;id&gt;-header</code>). The <code>title</code> slot gets <code>{ expanded }</code>; the
    body is the default slot, falling back to <code>text</code>.
  </p>
  <fr-accordion>
    <fr-accordion-panel id="props" title="Props only" text="Title and text both come from props." />
    <fr-accordion-panel id="slots">
      <template #title="{ expanded }">
        <fr-icon :icon="expanded ? 'mdi-folder-open' : 'mdi-folder'" class="mr-2" />
        Title slot ({{ expanded ? 'open' : 'closed' }})
      </template>
      The body is the default slot, so anything can go here.
      <fr-btn class="ml-2" size="small" label="Even a button" />
    </fr-accordion-panel>
    <fr-accordion-panel id="columns">
      <template #title>
        <span class="d-flex justify-space-between">
          <span>Title in columns</span>
          <span class="text-medium-emphasis">spans the row</span>
        </span>
      </template>
      The title slot takes the whole row up to the expand icon.
    </fr-accordion-panel>
    <fr-accordion-panel
      title="Custom icons"
      text="VExpansionPanel props still pass through."
      expand-icon="mdi-plus"
      collapse-icon="mdi-minus"
    />
    <fr-accordion-panel title="Disabled" text="Never seen." disabled />
  </fr-accordion>
</template>
