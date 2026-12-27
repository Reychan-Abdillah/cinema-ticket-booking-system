
import * as memberRepository from "../repositories/member.repository.js";
import AppError from "../utils/appError.utils.js";

export const createMember = async (member) => {
    return memberRepository.create(member);
};

export const getAllMembers = async () => {
    return memberRepository.getAll();
};

export const getMemberById = async (id_member) => {
    const member = await memberRepository.getById(id_member);

    if (!member) {
        throw new AppError("Member tidak ditemukan", 404);
    }

    return member;
};

export const updateMember = async (id_member, member) => {
    const existingMember = await memberRepository.getById(id_member);

    if (!existingMember) {
        throw new AppError("Member tidak ditemukan", 404);
    }

    return memberRepository.update(id_member, member);
};

export const deleteMember = async (id_member) => {
    const affectedRows = await memberRepository.remove(id_member);

    if (affectedRows === 0) {
        throw new AppError("Member tidak ditemukan", 404);
    }

    return affectedRows;
};
