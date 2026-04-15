package com.dwin.erp.dto;

import lombok.Data;
import java.util.List;

@Data
public class EmailRequest {
    private List<Long> customerIds;
    private String status;
}
