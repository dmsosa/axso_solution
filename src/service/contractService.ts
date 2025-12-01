export type TCountry = 'france' | 'spain' | 'switzerland';
export interface IContract {
    id: number;
    type: 'New Client' | 'Existing Client';
    business: 'New Business' | 'Previous Business';
    commodity: string;
    signatureDate: Date;
    country: TCountry;
    startDate: Date;
    endDate: Date;
}

export const CONTRACT_1: IContract = {
  id: 1,
  type: 'New Client',
  business: 'New Business',
  commodity: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  signatureDate: new Date('2024-01-12'),
  country: 'france',
  startDate: new Date('2024-02-01'),
  endDate: new Date('2025-02-01'),
};

export const CONTRACT_2: IContract = {
  id: 2,
  type: 'Existing Client',
  business: 'Previous Business',
  commodity: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  signatureDate: new Date('2023-11-05'),
  country: 'spain',
  startDate: new Date('2023-12-01'),
  endDate: new Date('2024-12-01'),
};

export const CONTRACT_3: IContract = {
  id: 3,
  type: 'New Client',
  business: 'New Business',
  commodity: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  signatureDate: new Date('2024-03-20'),
  country: 'switzerland',
  startDate: new Date('2024-04-01'),
  endDate: new Date('2025-04-01'),
};

export const CONTRACT_4: IContract = {
  id: 4,
  type: 'Existing Client',
  business: 'New Business',
  commodity: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  signatureDate: new Date('2023-09-15'),
  country: 'france',
  startDate: new Date('2023-10-01'),
  endDate: new Date('2024-10-01'),
};

export const CONTRACT_5: IContract = {
  id: 5,
  type: 'New Client',
  business: 'Previous Business',
  commodity: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  signatureDate: new Date('2024-02-10'),
  country: 'spain',
  startDate: new Date('2024-03-01'),
  endDate: new Date('2025-03-01'),
};

export const CONTRACT_6: IContract = {
  id: 6,
  type: 'Existing Client',
  business: 'Previous Business',
  commodity: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  signatureDate: new Date('2023-07-25'),
  country: 'switzerland',
  startDate: new Date('2023-08-01'),
  endDate: new Date('2024-08-01'),
};


export const CONTRACTS: IContract[] = [
  CONTRACT_1,
  CONTRACT_2,
  CONTRACT_3,
  CONTRACT_4,
  CONTRACT_5,
  CONTRACT_6,
];

export async function fetchContractById(id: number, delay=1500, shouldFail=false): Promise<IContract> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Failed to fetch contract data."));
        return;
      }
      const result = CONTRACTS.filter((c) => c.id === id);
      resolve(result[0]);
      return;
    }, (delay));
  })
}

export async function getContracts(delay = 1500): Promise<IContract[]> {
  return new Promise(resolve => {
    setTimeout(() => resolve(CONTRACTS), delay);
  });
}

export async function getContractById(id: number, delay = 1500): Promise<IContract| null> {
  return new Promise(resolve => {
    setTimeout(() => {
        const result = CONTRACTS.find((c) => c.id === id) || null;    
        resolve(result)
    }, delay);
  });
}

export async function postContract(partialContract: Omit<IContract, "id">, delay = 1500): Promise<IContract| null> {
    return new Promise(resolve => {
    setTimeout(() => {
        const posted = {id: CONTRACTS.length, ...partialContract};
        CONTRACTS.push(posted);
        resolve(posted)
    }, delay);
  });
}

export async function putContractById(id: number, updated: Omit<IContract, "id">, delay = 1500): Promise<IContract| null> {
  return new Promise(resolve => {
    setTimeout(() => {
      const index = CONTRACTS.findIndex(c => c.id === id);
      if (index === -1) return resolve(null);

      CONTRACTS[index] = { ...CONTRACTS[index], ...updated };
      resolve(CONTRACTS[index]);
    }, delay);
  });
}
export async function deleteContractById(id: number, delay = 1500): Promise<boolean> {
  return new Promise(resolve => {
    setTimeout(() => {
        const index = CONTRACTS.findIndex(c => c.id === id);
        if (index === -1) return resolve(false);

        CONTRACTS.splice(id, 1);    
        resolve(true)
    }, delay);
  });
}
