// Asset Management System - Main JS

$(document).ready(function () {
  // Auto-dismiss flash messages after 4 seconds
  setTimeout(function () {
    $('.alert').fadeOut('slow');
  }, 4000);

  // Initialize DataTables on any table with class "data-table"
  if ($.fn.DataTable) {
    $('table.data-table').DataTable({
      pageLength: 25,
      responsive: true
    });
  }

  // Highlight active nav link
  const path = window.location.pathname.split('/')[1];
  $('.navbar-nav .nav-link').each(function () {
    const href = $(this).attr('href');
    if (href && href !== '/' && href.includes(path) && path !== '') {
      $(this).addClass('fw-bold');
    }
  });

  // Confirm delete/scrap forms
  $('form[data-confirm]').on('submit', function (e) {
    const msg = $(this).data('confirm') || 'Are you sure?';
    if (!confirm(msg)) {
      e.preventDefault();
    }
  });

  // Auto-set today's date on empty date fields
  const today = new Date().toISOString().slice(0, 10);
  $('input[type="date"]').each(function () {
    if (!$(this).val()) {
      $(this).val(today);
    }
  });
});
