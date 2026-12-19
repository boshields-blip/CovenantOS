<script>
  import ContentLayout from '$lib/ContentLayout.svelte';
  import NewsletterSignup from '$lib/NewsletterSignup.svelte';
  import ContactLine from '$lib/ContactLine.svelte';
  import Content from '../../../content/the_room.md';
</script>

<ContentLayout title="The Room" module="Aletheia Study Center" moduleHref="/" homeHref="">
  <Content />
  <ContactLine />
  <div class="mt-10"><NewsletterSignup heading="Be told when the doors open" /></div>
</ContentLayout>
