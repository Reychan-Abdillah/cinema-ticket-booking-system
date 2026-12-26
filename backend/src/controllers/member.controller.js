
import * as memberService from "../services/member.service.js";
import jsend from "../utils/jsend.utils.js";

export const createMember = async (req, res) => {
    const member = req.body;

    const id_member = await memberService.createMember(member);

    return jsend.success(res, { id_member }, 201);
};

export const getAllMembers = async (req, res) => {
    const members = await memberService.getAllMembers();

    return jsend.success(res, members);
};

export const getMemberById = async (req, res) => {
    const id_member = req.params.id_member;

    const member = await memberService.getMemberById(id_member);

    return jsend.success(res, member);
};

export const updateMember = async (req, res) => {
    const id_member = req.params.id_member;
    const member = req.body;

    await memberService.updateMember(id_member, member);

    return jsend.success(res, {
        message: "Member berhasil diperbarui"
    });
};

export const deleteMember = async (req, res) => {
    const id_member = req.params.id_member;

    await memberService.deleteMember(id_member);

    return jsend.success(res, {
        message: "Member berhasil dihapus"
    });
};
