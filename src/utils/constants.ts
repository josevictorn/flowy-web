export const betterAuthErrorMap: Record<string, string> = {
  YOU_ARE_NOT_ALLOWED_TO_CREATE_A_NEW_ORGANIZATION:
    'Você não tem permissão para criar uma nova organização.',
  YOU_HAVE_REACHED_THE_MAXIMUM_NUMBER_OF_ORGANIZATIONS:
    'Você atingiu o número máximo de organizações.',
  ORGANIZATION_ALREADY_EXISTS: 'A organização já existe.',
  ORGANIZATION_SLUG_ALREADY_TAKEN:
    'O identificador da organização já está em uso.',
  ORGANIZATION_NOT_FOUND: 'Organização não encontrada.',
  USER_IS_NOT_A_MEMBER_OF_THE_ORGANIZATION:
    'Usuário não é membro da organização.',
  YOU_ARE_NOT_ALLOWED_TO_UPDATE_THIS_ORGANIZATION:
    'Você não tem permissão para atualizar esta organização.',
  YOU_ARE_NOT_ALLOWED_TO_DELETE_THIS_ORGANIZATION:
    'Você não tem permissão para excluir esta organização.',
  NO_ACTIVE_ORGANIZATION: 'Nenhuma organização ativa.',
  USER_IS_ALREADY_A_MEMBER_OF_THIS_ORGANIZATION:
    'Usuário já é membro desta organização.',
  MEMBER_NOT_FOUND: 'Membro não encontrado.',
  ROLE_NOT_FOUND: 'Função não encontrada.',
  YOU_ARE_NOT_ALLOWED_TO_CREATE_A_NEW_TEAM:
    'Você não tem permissão para criar uma nova equipe.',
  TEAM_ALREADY_EXISTS: 'Equipe já existe.',
  TEAM_NOT_FOUND: 'Equipe não encontrada.',
  YOU_CANNOT_LEAVE_THE_ORGANIZATION_AS_THE_ONLY_OWNER:
    'Você não pode sair da organização sendo o único proprietário.',
  YOU_CANNOT_LEAVE_THE_ORGANIZATION_WITHOUT_AN_OWNER:
    'Você não pode sair da organização sem um proprietário.',
  YOU_ARE_NOT_ALLOWED_TO_DELETE_THIS_MEMBER:
    'Você não tem permissão para remover este membro.',
  YOU_ARE_NOT_ALLOWED_TO_INVITE_USERS_TO_THIS_ORGANIZATION:
    'Você não tem permissão para convidar usuários para esta organização.',
  USER_IS_ALREADY_INVITED_TO_THIS_ORGANIZATION:
    'Usuário já foi convidado para esta organização.',
  INVITATION_NOT_FOUND: 'Convite não encontrado.',
  YOU_ARE_NOT_THE_RECIPIENT_OF_THE_INVITATION:
    'Você não é o destinatário do convite.',
  EMAIL_VERIFICATION_REQUIRED_BEFORE_ACCEPTING_OR_REJECTING_INVITATION:
    'Verificação de e-mail obrigatória antes de aceitar ou recusar o convite.',
  YOU_ARE_NOT_ALLOWED_TO_CANCEL_THIS_INVITATION:
    'Você não tem permissão para cancelar este convite.',
  INVITER_IS_NO_LONGER_A_MEMBER_OF_THE_ORGANIZATION:
    'Quem convidou não é mais membro da organização.',
  YOU_ARE_NOT_ALLOWED_TO_INVITE_USER_WITH_THIS_ROLE:
    'Você não tem permissão para convidar um usuário com este papel.',
  FAILED_TO_RETRIEVE_INVITATION: 'Falha ao recuperar o convite.',
  YOU_HAVE_REACHED_THE_MAXIMUM_NUMBER_OF_TEAMS:
    'Você atingiu o número máximo de equipes.',
  UNABLE_TO_REMOVE_LAST_TEAM: 'Não é possível remover a última equipe.',
  YOU_ARE_NOT_ALLOWED_TO_UPDATE_THIS_MEMBER:
    'Você não tem permissão para atualizar este membro.',
  ORGANIZATION_MEMBERSHIP_LIMIT_REACHED:
    'Limite de membros da organização atingido.',
  YOU_ARE_NOT_ALLOWED_TO_CREATE_TEAMS_IN_THIS_ORGANIZATION:
    'Você não tem permissão para criar equipes nesta organização.',
  YOU_ARE_NOT_ALLOWED_TO_DELETE_TEAMS_IN_THIS_ORGANIZATION:
    'Você não tem permissão para excluir equipes nesta organização.',
  YOU_ARE_NOT_ALLOWED_TO_UPDATE_THIS_TEAM:
    'Você não tem permissão para atualizar esta equipe.',
  YOU_ARE_NOT_ALLOWED_TO_DELETE_THIS_TEAM:
    'Você não tem permissão para excluir esta equipe.',
  INVITATION_LIMIT_REACHED: 'Limite de convites atingido.',
  TEAM_MEMBER_LIMIT_REACHED: 'Limite de membros da equipe atingido.',
  USER_IS_NOT_A_MEMBER_OF_THE_TEAM: 'Usuário não é membro da equipe.',
  YOU_CAN_NOT_ACCESS_THE_MEMBERS_OF_THIS_TEAM:
    'Você não tem permissão para listar os membros desta equipe.',
  YOU_DO_NOT_HAVE_AN_ACTIVE_TEAM: 'Você não possui uma equipe ativa.',
  YOU_ARE_NOT_ALLOWED_TO_CREATE_A_NEW_TEAM_MEMBER:
    'Você não tem permissão para criar um novo membro.',
  YOU_ARE_NOT_ALLOWED_TO_REMOVE_A_TEAM_MEMBER:
    'Você não tem permissão para remover um membro da equipe.',
  YOU_ARE_NOT_ALLOWED_TO_ACCESS_THIS_ORGANIZATION:
    'Você não tem permissão para acessar esta organização como proprietário.',
  YOU_ARE_NOT_A_MEMBER_OF_THIS_ORGANIZATION:
    'Você não é membro desta organização.',
  MISSING_AC_INSTANCE:
    'Dynamic Access Control requer uma instância ac pré-definida no plugin de autenticação do servidor. Veja os logs do servidor para mais informações.',
  YOU_MUST_BE_IN_AN_ORGANIZATION_TO_CREATE_A_ROLE:
    'Você deve estar em uma organização para criar uma função.',
  YOU_ARE_NOT_ALLOWED_TO_CREATE_A_ROLE:
    'Você não tem permissão para criar uma função.',
  YOU_ARE_NOT_ALLOWED_TO_UPDATE_A_ROLE:
    'Você não tem permissão para atualizar uma função.',
  YOU_ARE_NOT_ALLOWED_TO_DELETE_A_ROLE:
    'Você não tem permissão para excluir uma função.',
  YOU_ARE_NOT_ALLOWED_TO_READ_A_ROLE:
    'Você não tem permissão para ler uma função.',
  YOU_ARE_NOT_ALLOWED_TO_LIST_A_ROLE:
    'Você não tem permissão para listar funções.',
  YOU_ARE_NOT_ALLOWED_TO_GET_A_ROLE:
    'Você não tem permissão para obter uma função.',
  TOO_MANY_ROLES: 'Esta organização possui funções demais.',
  INVALID_RESOURCE: 'O recurso informado na permissão é inválido.',
  ROLE_NAME_IS_ALREADY_TAKEN: 'Esse nome de função já está em uso.',
  CANNOT_DELETE_A_PRE_DEFINED_ROLE:
    'Não é possível excluir uma função pré-definida.',
  USER_NOT_FOUND: 'Usuário não encontrado.',
  FAILED_TO_CREATE_USER: 'Falha ao criar usuário.',
  FAILED_TO_CREATE_SESSION: 'Falha ao criar sessão.',
  FAILED_TO_UPDATE_USER: 'Falha ao atualizar usuário.',
  FAILED_TO_GET_SESSION: 'Falha ao obter sessão.',
  INVALID_PASSWORD: 'Senha inválida.',
  INVALID_EMAIL: 'E-mail inválido.',
  INVALID_EMAIL_OR_PASSWORD: 'E-mail e/ou senha inválidos.',
  INVALID_USER: 'Usuário inválido.',
  SOCIAL_ACCOUNT_ALREADY_LINKED: 'Conta social já vinculada.',
  PROVIDER_NOT_FOUND: 'Provedor não encontrado.',
  INVALID_TOKEN: 'Token inválido.',
  TOKEN_EXPIRED: 'Token expirado.',
  ID_TOKEN_NOT_SUPPORTED: 'id_token não suportado.',
  FAILED_TO_GET_USER_INFO: 'Falha ao obter informações do usuário.',
  USER_EMAIL_NOT_FOUND: 'E-mail do usuário não encontrado.',
  EMAIL_NOT_VERIFIED: 'E-mail não verificado.',
  PASSWORD_TOO_SHORT: 'Senha muito curta.',
  PASSWORD_TOO_LONG: 'Senha muito longa.',
  USER_ALREADY_EXISTS: 'Usuário já existe.',
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: 'Usuário já existe. Use outro e-mail.',
  EMAIL_CAN_NOT_BE_UPDATED: 'E-mail não pode ser atualizado.',
  CREDENTIAL_ACCOUNT_NOT_FOUND: 'Conta de credencial não encontrada.',
  SESSION_EXPIRED: 'Sessão expirada. Reautentique para continuar.',
  FAILED_TO_UNLINK_LAST_ACCOUNT: 'Não é possível desvincular a última conta.',
  ACCOUNT_NOT_FOUND: 'Conta não encontrada.',
  USER_ALREADY_HAS_PASSWORD:
    'Usuário já possui senha. Informe-a para excluir a conta.',
  CROSS_SITE_NAVIGATION_LOGIN_BLOCKED:
    'Login bloqueado por navegação cruzada. Possível ataque CSRF.',
  VERIFICATION_EMAIL_NOT_ENABLED: 'Verificação de e-mail não está habilitada.',
  EMAIL_ALREADY_VERIFIED: 'E-mail já verificado.',
  EMAIL_MISMATCH: 'E-mail não corresponde.',
  SESSION_NOT_FRESH: 'Sessão não está atualizada.',
  LINKED_ACCOUNT_ALREADY_EXISTS: 'Conta vinculada já existe.',
  INVALID_ORIGIN: 'Origem inválida.',
  INVALID_CALLBACK_URL: 'callbackURL inválida.',
  INVALID_REDIRECT_URL: 'redirectURL inválida.',
  INVALID_ERROR_CALLBACK_URL: 'errorCallbackURL inválida.',
  INVALID_NEW_USER_CALLBACK_URL: 'newUserCallbackURL inválida.',
  MISSING_OR_NULL_ORIGIN: 'Origem ausente ou nula.',
  CALLBACK_URL_REQUIRED: 'callbackURL é obrigatória.',
  FAILED_TO_CREATE_VERIFICATION: 'Não foi possível criar verificação.',
  FIELD_NOT_ALLOWED: 'Campo não permitido.',
  ASYNC_VALIDATION_NOT_SUPPORTED: 'Validação assíncrona não suportada.',
  VALIDATION_ERROR: 'Erro de validação.',
  MISSING_FIELD: 'Campo obrigatório.',
}
