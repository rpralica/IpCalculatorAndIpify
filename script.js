const btnCalculate = document.getElementById('btnCalculate');
const subnetMask = document.getElementById('subnetMask');
const wildcardMask = document.getElementById('wildcardMask');
const firstHost = document.getElementById('firstHost');
const lastHost = document.getElementById('lastHost');
const networkAddress = document.getElementById('networkAddress');
const broadcastAddress = document.getElementById('broadcastAddress');
const subnetBits = document.getElementById('subnetBits');
const assignableHosts = document.getElementById('assignableHosts');

function fetchIp(subnet) {
  fetch(`https://networkcalc.com/api/ip/${subnet}`)
    .then(res => res.json())
    .then(data => {
      console.log(data);
      return ipCalc(data);
    });
}

btnCalculate.addEventListener('click', function (e) {
  //e.preventDefault();
  const subnet = document.getElementById('ipAddress').value;
  fetchIp(subnet);

});

function ipCalc(data) {
  subnetMask.value = data.address.subnet_mask;
  wildcardMask.value = data.address.wildcard_mask;
  firstHost.value = data.address.first_assignable_host;
  lastHost.value = data.address.last_assignable_host;
  networkAddress.value = data.address.network_address;
  subnetBits.value = data.address.subnet_bits;
  assignableHosts.value = data.address.assignable_hosts;
  broadcastAddress.value = data.address.broadcast_address;
}

function ipify() {
  fetch('https://api.ipify.org')
    .then(res => res.text())
    .then(ip => {
      document.getElementById('publicAddress').textContent = ip;
    });
}

ipify();
