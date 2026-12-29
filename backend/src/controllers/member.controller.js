
import * as memberService from "../services/member.service.js";
import jsend from "../utils/jsend.utils.js";

export const getAllMembers = async (req, res) => {
    const members = await memberService.getAllMembers();

    return jsend.success(res, members);
};

export const getMemberById = async (req, res) => {
    const id_member = req.params.id_member
    const member = await memberService.getMemberById(id_member);

    return jsend.success(res, member);
};

export const updateMember = async (req, res) => {
    const id_member = req.params.id_member
    const member = req.body
    await memberService.updateMember(id_member, member)
    return jsend.success(res);
};
