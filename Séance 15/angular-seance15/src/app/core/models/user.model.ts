export type UserRole = 'MEMBRE' | 'MODERATEUR' | 'ADMINISTRATEUR';

/**
 * 1. Le DTO : Tolérant, le temps de la saisie humaine.
 * Il peut être vide, incomplet ou temporairement erroné.
 */
export interface InscriptionDTO {
  nomComplet: string;
  email: string;
}

export interface InscriptionFormDTO {
  nomComplet: string;
  email: string;
  motDePasse: string;
  confirmationMotDePasse: string;
  role: UserRole;
  conditionsAcceptees: boolean;
  codePostal?: string;
}

/**
 * 2. L'Entité Métier POO : Inviolable, protégée par des invariants stricts.
 * Elle ne doit JAMAIS recevoir de données corrompues.
 */
export class UserAccount {
  constructor(
    public readonly id: string,
    public readonly nomComplet: string,
    public readonly email: string,
    public readonly role: UserRole = 'MEMBRE',
    public readonly dateInscription: Date = new Date()
  ) {
    if (!id || id.trim().length === 0) {
      throw new Error('Invariant rompu : L\'identifiant système est obligatoire.');
    }
    if (!nomComplet || nomComplet.trim().length < 3) {
      throw new Error('Invariant rompu : Le nom doit compter au moins 3 caractères.');
    }
    if (!email || !email.includes('@') || !email.includes('.')) {
      throw new Error('Invariant rompu : Format d\'adresse email RFC invalide.');
    }
  }

  get initials(): string {
    return this.nomComplet
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }

  /**
   * 🏭 La SEULE porte du sas de décontamination vers l'entité :
   * Appelée uniquement lorsque le formulaire Signal Forms a tout certifié conforme.
   */
  static fromDTO(dto: InscriptionDTO | InscriptionFormDTO): UserAccount {
    const id = 'USR-' + Math.random().toString(36).slice(2, 7).toUpperCase();
    const role: UserRole = ('role' in dto && dto.role) ? dto.role : 'MEMBRE';
    return new UserAccount(id, dto.nomComplet.trim(), dto.email.trim(), role);
  }
}
