<template>
    <div data-id="totalAmount">
        {{ data?.paymentInfo.totalAmount }}
    </div>
</template>

<script setup lang="ts">
const { data } = await useAsyncData<{ paymentInfo: { totalAmount: number } }>(
    "example",
    () => $fetch("/api/example"),
);
</script>
