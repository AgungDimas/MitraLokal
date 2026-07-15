<template>
  <AdminLayout>
    <h1 class="text-2xl font-bold mb-6">Pesanan</h1>

    <div class="bg-white rounded-xl p-6">
      <table class="w-full text-sm">
        <thead class="border-b text-gray-500">
          <tr>
            <th class="text-left py-3">ID</th>
            <th class="text-left py-3">Pembeli</th>
            <th class="text-left py-3">Total</th>
            <th class="text-left py-3">Status</th>
            <th class="text-left py-3">Tanggal</th>
            <th class="text-left py-3">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr class="border-b">
            <td class="py-3">#ORD-091</td>
            <td class="py-3">Made Wijaya</td>
            <td class="py-3">Rp 120.000</td>
            <td><span class="badge-warning">Diproses</span></td>
            <td>12 Okt 2025</td>
            <td>
              <button class="text-green-500">Detail</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </AdminLayout>
</template>
