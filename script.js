 document.addEventListener("DOMContentLoaded", () => {
      const coffeeRates = {
        "Espresso": 4,
        "Americano": 3.5,
        "Cappuccino": 5,
        "Latte": 5.5,
        "Flat White": 5,
        "Mocha": 6,
        "Macchiato": 4.5,
        "Cold Brew": 4,
        "Iced Coffee": 3.5,
        "French Press": 4.5,
        "Turkish Coffee": 5,
        "Filter Coffee": 3
      };

      const orderModal = new bootstrap.Modal(document.getElementById('orderModal'));
      const coffeeNameInput = document.getElementById('coffeeName');
      const quantityInput = document.getElementById('quantity');
      const rateInput = document.getElementById('rate');
      const totalInput = document.getElementById('total');
      const form = document.getElementById('coffeeOrderForm');
      const confirmation = document.getElementById('confirmation');

      function calculateTotal() {
        const quantity = parseInt(quantityInput.value) || 1;
        const rate = parseFloat(rateInput.value) || 5;
        totalInput.value = (quantity * rate).toFixed(2);
      }

      document.querySelectorAll('.order-btn').forEach(button => {
        button.addEventListener('click', () => {
          const coffeeName = button.dataset.coffee;
          coffeeNameInput.value = coffeeName;
          quantityInput.value = 1;
          rateInput.value = coffeeRates[coffeeName] || 5;
          calculateTotal();
          confirmation.innerText = '';
          orderModal.show();
        });
      });

      quantityInput.addEventListener('input', calculateTotal);
      rateInput.addEventListener('input', calculateTotal);

      form.addEventListener('submit', e => {
        e.preventDefault();
        confirmation.innerText = `Order placed! ${quantityInput.value} cup(s) of ${coffeeNameInput.value} for $${totalInput.value}`;
        form.reset();
        coffeeNameInput.value = '';
        totalInput.value = '';
      });
    });