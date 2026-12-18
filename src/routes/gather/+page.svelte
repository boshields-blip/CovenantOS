<script>
  import ContentLayout from '$lib/ContentLayout.svelte';
  import NewsletterSignup from '$lib/NewsletterSignup.svelte';
  import ContactLine from '$lib/ContactLine.svelte';
  import Content from '../../../content/gather.md';
</script>

<ContentLayout title="Gather" module="Aletheia Study Center" moduleHref="/" homeHref="">
  <Content />
  <ContactLine />
  <div class="mt-10"><NewsletterSignup heading="Hear about new writing and gatherings" /></div>
</ContentLayout>
