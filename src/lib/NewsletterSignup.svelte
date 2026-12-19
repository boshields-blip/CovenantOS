<script>
  import { site } from '$lib/site';
  export let heading = 'New writing, by email';
</script>

{#if site.newsletter.action}
  <form
    action={site.newsletter.action}
    method={site.newsletter.method}
    class="reflective-prompt not-prose"
  >
    <p class="font-serif-display text-lg font-semibold text-charcoal">{heading}</p>
    <p class="mt-1 text-base text-slate-covenant">
      A short note when I post something new. Nothing else. You can leave any time.
    </p>
    <div class="mt-3 flex flex-wrap gap-3">
      <label class="sr-only" for="signup-email">Email address</label>
      <input
        id="signup-email"
        type="email"
        name={site.newsletter.emailField}
        required
        placeholder="you@example.com"
        class="min-w-0 flex-1 rounded-sm border border-ochre/40 bg-white/70 px-3 py-2 text-base"
      />
      <button
        type="submit"
        class="rounded-sm border border-ochre bg-ochre px-4 py-2 text-base text-parchment hover:bg-charcoal"
      >
        Subscribe
      </button>
    </div>
  </form>
{/if}
