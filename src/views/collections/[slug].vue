<template>
    <p>Collection details for {{ slug }} will be displayed here.</p>
</template>

<script>
import { useRoute } from 'vue-router';

export default {
    setup() {
        const route = useRoute();
        const slug = route.params.slug;

        return { slug };
    }
}
</script>