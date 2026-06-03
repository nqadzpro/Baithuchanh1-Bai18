class SecureWallet {
    #ownerName;
    #balance;
    constructor(ownerName, initialBalance = 0) {
        this.#ownerName = ownerName;
        this.#balance = initialBalance;
    }
    deposit(amount) {
        if (amount<=0 || !Number.isFinite(amount)) {
            return "Số tiền nạp không hợp lệ";
        }
        this.#balance += amount;
        return `Nạp thành công ${amount} VNĐ`;
    }
    withdraw(amount) {
        if (!Number.isFinite(amount) || amount <=0) {
            return "Số tiền rút không hợp lệ";
        }
        if (amount > this.#balance) {
            return "Số dư không đủ";
        }
        this.#balance -= amount;
        return `Rút thành công ${amount} VNĐ`;
    }
    getBalance(){
        return this.#balance;
    }
}
const wallet = new SecureWallet("Anh", 1000);
wallet.withdraw(-500);
console.log(wallet.withdraw(-500));
console.log(wallet.getBalance());
//
const wallet1 = new SecureWallet("Anh", 1000);
wallet1.withdraw(0);
console.log(wallet1.withdraw(-500));
console.log(wallet1.getBalance());
//
const wallet2 = new SecureWallet("Anh", 1000);
wallet2.withdraw(1500);
console.log(wallet2.withdraw(-500));
console.log(wallet2.getBalance());
//
const wallet3 = new SecureWallet("Anh", 1000);
wallet3.withdraw("500");
wallet3.withdraw("abc");
wallet3.withdraw(null);
wallet3.withdraw(undefined);
console.log(wallet3.withdraw(-500));
console.log(wallet3.getBalance());
//
const wallet4 = new SecureWallet("Anh", 1000);
wallet4.withdraw(Infinity);
wallet4.withdraw(-Infinity);
wallet4.withdraw(NaN);
console.log(wallet4.withdraw(-500));
console.log(wallet4.getBalance());
