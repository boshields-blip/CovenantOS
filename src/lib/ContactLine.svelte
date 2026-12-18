<script>
  import { site } from '$lib/site';
</script>

{#if site.contactEmail}
  <p class="mt-6 text-lg">
    <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
  </p>
{/if}
