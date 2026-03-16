$(function () {
  const $modal = $('#promoModal');
  const $button = $('#btnAbrirModal');

  function disableButtonForModal() {
    $button.prop('disabled', true)
      .removeClass('btn-warning btn-success')
      .addClass('btn-danger')
      .text('Modal en apertura...');
  }

  function enableButtonAfterModal() {
    $button.prop('disabled', false)
      .removeClass('btn-danger btn-success')
      .addClass('btn-warning')
      .text('Abrir modal de promoción');
  }

  $modal.on('show.bs.modal', function () {
    console.log('show.bs.modal -> el modal comienza a abrirse');
    disableButtonForModal();
  });

  $modal.on('shown.bs.modal', function () {
    console.log('shown.bs.modal -> el modal terminó de abrirse');
  });

  $modal.on('hide.bs.modal', function () {
    console.log('hide.bs.modal -> el modal comienza a ocultarse');
  });

  $modal.on('hidden.bs.modal', function () {
    console.log('hidden.bs.modal -> el modal terminó de ocultarse');
    enableButtonAfterModal();
  });
});
